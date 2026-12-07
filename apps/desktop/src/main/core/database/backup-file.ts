import { randomUUID } from "node:crypto";
import { closeSync, openSync, renameSync, rmSync } from "node:fs";
import path from "node:path";

import Database from "better-sqlite3";
import { readMigrationFiles } from "drizzle-orm/migrator";
import { app } from "electron/main";
import { z } from "zod";

import type { BackupDetails } from "@shared/contracts/backups";

import { migrateDatabase } from "./migrate.js";

const metadataTable = "__tenderlayer_backup";
const recordTables: readonly string[] = ["organizations", "departments", "contracts", "employees"];
const metadataSql = `CREATE TABLE ${metadataTable} (manifest TEXT NOT NULL)`;
const manifestSchema = z.object({
  format: z.literal("tenderlayer-backup"),
  version: z.literal(1),
  createdAt: z.iso.datetime(),
  appVersion: z.string().min(1).max(100),
});

function readManifest(database: Database.Database) {
  const metadata = database
    .prepare("SELECT sql FROM sqlite_schema WHERE name = ? AND type = 'table'")
    .get(metadataTable) as { sql: string } | undefined;
  if (metadata?.sql !== metadataSql) throw new Error("Choose a TenderLayer backup file created with Backup & restore.");
  const rows = database.prepare(`SELECT manifest FROM ${metadataTable} LIMIT 2`).all() as { manifest: string }[];
  if (rows.length !== 1 || rows[0]!.manifest.length > 4096) throw new Error("This backup has invalid backup details.");
  return manifestSchema.parse(JSON.parse(rows[0]!.manifest));
}

function schemaEntries(database: Database.Database) {
  return database
    .prepare(`SELECT type, name, tbl_name, sql FROM sqlite_schema
      WHERE name NOT GLOB 'sqlite_*' AND NOT (type = 'table' AND name = ?)
      ORDER BY type, name`)
    .all(metadataTable);
}

interface SchemaEntry {
  type: string;
  name: string;
  tbl_name: string;
  sql: string | null;
}

function schemaShape(database: Database.Database) {
  return (schemaEntries(database) as SchemaEntry[]).map(({ type, name, tbl_name }) => ({ type, name, tbl_name }));
}

function copyRecords(source: Database.Database, destination: Database.Database) {
  function tableNames(database: Database.Database) {
    return (schemaEntries(database) as SchemaEntry[])
      .filter(({ type, name }) => type === "table" && name !== "__drizzle_migrations")
      .map(({ name }) => name);
  }
  const sourceTables = tableNames(source);
  const destinationTables = tableNames(destination);
  if ([...sourceTables, ...destinationTables].some((table) => !recordTables.includes(table))) {
    throw new Error(
      "This backup contains record tables that this version cannot restore. Your current data has not changed.",
    );
  }
  const tables = new Set(destinationTables);
  destination.transaction(() => {
    // Parents must be copied before children; the destination enforces its own current constraints.
    for (const table of recordTables) {
      if (!tables.has(table)) continue;
      const sourceColumns = source.pragma(`table_xinfo("${table}")`);
      const columns = destination.pragma(`table_xinfo("${table}")`) as { name: string }[];
      if (JSON.stringify(sourceColumns) !== JSON.stringify(columns)) {
        throw new Error("This backup’s database columns are not supported.");
      }
      const names = columns.map(({ name }) => `"${name}"`).join(", ");
      const parameters = columns.map(() => "?").join(", ");
      const select = source.prepare(`SELECT ${names} FROM "${table}"`).raw().safeIntegers();
      const insert = destination.prepare(`INSERT INTO "${table}" (${names}) VALUES (${parameters})`);
      for (const row of select.iterate()) insert.run(...(row as unknown[]));
    }
  })();
}

function assertIntegrity(database: Database.Database) {
  const violations = database.pragma("foreign_key_check");
  if (
    database.pragma("integrity_check", { simple: true }) !== "ok" ||
    !Array.isArray(violations) ||
    violations.length > 0
  ) {
    throw new Error("This backup failed its database integrity check. Your current data has not changed.");
  }
}

function details(
  database: Database.Database,
  manifest: z.infer<typeof manifestSchema>,
  fileName: string,
): BackupDetails {
  function count(table: string) {
    const row = database.prepare(`SELECT count(*) AS total FROM ${table} WHERE deleted_at IS NULL`).get() as {
      total: number;
    };
    return row.total;
  }
  return {
    fileName,
    createdAt: manifest.createdAt,
    appVersion: manifest.appVersion,
    organizations: count("organizations"),
    departments: count("departments"),
    contracts: count("contracts"),
    employees: count("employees"),
  };
}

export function finishBackup(filePath: string, fileName: string): BackupDetails {
  const database = new Database(filePath);
  try {
    database.pragma("journal_mode = DELETE");
    assertIntegrity(database);
    const manifest = {
      format: "tenderlayer-backup" as const,
      version: 1 as const,
      createdAt: new Date().toISOString(),
      appVersion: app.getVersion(),
    };
    database.exec(metadataSql);
    database.prepare(`INSERT INTO ${metadataTable} (manifest) VALUES (?)`).run(JSON.stringify(manifest));
    return details(database, manifest, fileName);
  } finally {
    database.close();
  }
}

// Only used for the app's own recovery snapshot. Rollback must preserve its original schema and history.
export function unwrapRecoveryBackup(filePath: string) {
  const database = new Database(filePath, { fileMustExist: true });
  try {
    readManifest(database);
    assertIntegrity(database);
    database.exec(`DROP TABLE ${metadataTable}`);
  } finally {
    database.close();
  }
}

// Read imported databases without executing their DDL. Rebuild records using only bundled migrations.
export function prepareBackup(filePath: string, fileName: string): BackupDetails {
  const database = new Database(filePath, { fileMustExist: true, readonly: true });
  const normalizedPath = `${filePath}.normalized-${randomUUID()}`;
  let reference: Database.Database | undefined;
  try {
    database.pragma("trusted_schema = OFF");
    const manifest = readManifest(database);
    const migrationsFolder = path.join(app.getAppPath(), "drizzle");
    const migrations = readMigrationFiles({ migrationsFolder });
    const history = database.prepare("SELECT created_at FROM __drizzle_migrations ORDER BY created_at").all() as {
      created_at: number;
    }[];
    const timestamps = history.map(({ created_at }) => Number(created_at));
    if (timestamps.length === 0 || timestamps.some((timestamp) => !Number.isSafeInteger(timestamp) || timestamp <= 0)) {
      throw new Error("This backup has an unsupported database version.");
    }
    const latest = timestamps[timestamps.length - 1]!;
    const latestSupported = migrations[migrations.length - 1];
    if (!latestSupported) throw new Error("No supported database migrations are available");
    if (latest > latestSupported.folderMillis) {
      throw new Error("This backup needs a newer version of TenderLayer. Update the app first.");
    }
    // Older installs can retain entries from before migration consolidation. Row count and SQL hashes are not schema versions.
    const migrationCount = migrations.findIndex((migration) => migration.folderMillis === latest) + 1;
    if (migrationCount === 0) {
      throw new Error("This backup has an unsupported database version.");
    }
    closeSync(openSync(normalizedPath, "wx", 0o600));
    const normalized = new Database(normalizedPath);
    reference = normalized;
    migrateDatabase(normalized, migrationsFolder, migrationCount);
    if (JSON.stringify(schemaShape(database)) !== JSON.stringify(schemaShape(normalized))) {
      throw new Error("This backup’s database structure is not supported.");
    }
    assertIntegrity(database);
    try {
      copyRecords(database, normalized);
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("This backup")) throw error;
      throw new Error(
        "This backup contains records that do not meet the supported database rules. Your current data has not changed.",
      );
    }
    migrateDatabase(normalized, migrationsFolder);
    assertIntegrity(normalized);
    const result = details(normalized, manifest, fileName);
    normalized.close();
    database.close();
    renameSync(normalizedPath, filePath);
    return result;
  } finally {
    if (database.open) database.close();
    if (reference?.open) reference.close();
    rmSync(normalizedPath, { force: true });
  }
}
