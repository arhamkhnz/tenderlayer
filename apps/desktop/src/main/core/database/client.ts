import path from "node:path";

import Database from "better-sqlite3";
import { drizzle, type BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { app } from "electron/main";

import { migrateDatabase } from "./migrate.js";
import * as schema from "./schema/index.js";

export type DatabaseClient = BetterSQLite3Database<typeof schema>;

let sqliteClient: Database.Database | undefined;
let databaseClient: DatabaseClient | undefined;
let maintenance = false;

export function getDatabasePath() {
  const fileName = app.isPackaged ? "tenderlayer.db" : "tenderlayer-dev.db";
  return process.env.TENDERLAYER_DB_PATH ?? path.join(app.getPath("userData"), fileName);
}

export function setDatabaseMaintenance(value: boolean) {
  maintenance = value;
}

export function getSqliteClient(): Database.Database {
  if (!sqliteClient) throw new Error("Database has not been initialized");
  return sqliteClient;
}

export function initializeDatabase(): DatabaseClient {
  if (databaseClient) {
    return databaseClient;
  }

  const databasePath = getDatabasePath();
  const sqlite = new Database(databasePath, { timeout: 5_000 });

  try {
    sqlite.pragma("foreign_keys = ON");
    sqlite.pragma("journal_mode = WAL");

    const database = drizzle(sqlite, { schema });
    const migrationsFolder = path.join(app.getAppPath(), "drizzle");

    migrateDatabase(sqlite, migrationsFolder);

    sqliteClient = sqlite;
    databaseClient = database;

    return database;
  } catch (error) {
    sqlite.close();
    throw error;
  }
}

export function getDatabase(): DatabaseClient {
  if (maintenance) throw new Error("A restore is in progress. Please wait for TenderLayer to restart.");
  if (!databaseClient) {
    throw new Error("Database has not been initialized");
  }

  return databaseClient;
}

export function closeDatabase() {
  sqliteClient?.close();
  sqliteClient = undefined;
  databaseClient = undefined;
}
