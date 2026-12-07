import { createHash, randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { chmod, copyFile, mkdir, open, readFile, rename, rm, stat } from "node:fs/promises";
import path from "node:path";

import { shell } from "electron";
import { app, BrowserWindow, dialog, ipcMain } from "electron/main";
import { z } from "zod";

import { backupIpcChannels, type BackupState } from "@shared/contracts/backups";

import { finishBackup, prepareBackup, unwrapRecoveryBackup } from "./database/backup-file.js";
import {
  closeDatabase,
  getDatabasePath,
  getSqliteClient,
  initializeDatabase,
  setDatabaseMaintenance,
} from "./database/client.js";
import { assertTrustedSender } from "./ipc-security.js";
import { setLastOpenedOrganizationId } from "./preferences.js";

let state: BackupState = {
  revision: 0,
  status: "idle",
  percent: null,
  details: null,
  selectionId: null,
  message: null,
  hasRecoveryCopy: false,
};
let busy = false;
let exportPath: string | undefined;
let recoveryPath: string | undefined;
let selection: { id: string; checksum: string } | undefined;
let restartScheduled = false;

const journalSchema = z.object({
  id: z.uuid(),
  checksum: z.string().regex(/^[a-f0-9]{64}$/),
  phase: z.enum(["ready", "applying"]),
});
type RestoreJournal = z.infer<typeof journalSchema>;

function paths(id: string) {
  const database = getDatabasePath();
  const parent = path.dirname(database);
  return {
    database,
    journal: `${database}.restore.json`,
    stage: path.join(parent, `.tenderlayer-restore-${id}`),
    candidate: path.join(parent, `.tenderlayer-restore-${id}`, "database.db"),
    recovery: path.join(parent, "backups", `before-restore-${id}.tenderlayer-backup`),
    replacement: `${database}.replacement-${id}`,
  };
}

function publish(change: Partial<BackupState>) {
  state = { ...state, ...change, revision: state.revision + 1 };
  for (const window of BrowserWindow.getAllWindows()) {
    if (window.isDestroyed() || window.webContents.isDestroyed()) continue;
    try {
      window.webContents.send(backupIpcChannels.changed, state);
    } catch {
      // A renderer closing or reloading must not interrupt a database operation. It can fetch the state again.
    }
  }
  return state;
}

export function isBackupBusy() {
  return busy;
}

async function checksum(file: string) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return hash.digest("hex");
}

async function syncFile(file: string) {
  const handle = await open(file, "r+");
  try {
    await handle.sync();
  } finally {
    await handle.close();
  }
}

async function syncDirectory(directory: string) {
  // Windows does not support opening directories for fsync. The files themselves are synced on every platform.
  if (process.platform === "win32") return;
  const handle = await open(directory, "r");
  try {
    await handle.sync();
  } finally {
    await handle.close();
  }
}

async function saveJournal(journal: RestoreJournal) {
  const file = paths(journal.id).journal;
  const temp = `${file}.tmp`;
  const handle = await open(temp, "w", 0o600);
  try {
    await handle.writeFile(JSON.stringify(journal));
    await handle.sync();
  } finally {
    await handle.close();
  }
  await rename(temp, file);
  await syncDirectory(path.dirname(file));
}

async function removeRestoreJournal(file: string) {
  await rm(file, { force: true });
  await syncDirectory(path.dirname(file));
}

async function discardSelection() {
  if (selection) await rm(paths(selection.id).stage, { recursive: true, force: true });
  selection = undefined;
}

async function replaceDatabase(source: string, id: string) {
  const files = paths(id);
  await copyFile(source, files.replacement);
  await chmod(files.replacement, 0o600);
  if (source === files.recovery) unwrapRecoveryBackup(files.replacement);
  await syncFile(files.replacement);
  // All database connections are closed at this point. Old WAL data must never be replayed into the replacement.
  await rm(`${files.database}-wal`, { force: true });
  await rm(`${files.database}-shm`, { force: true });
  await rename(files.replacement, files.database);
  await syncDirectory(path.dirname(files.database));
}

// A journal left in "applying" means the last launch was interrupted. Recover the original rather than retrying blindly.
export async function initializeDatabaseWithRestore() {
  const journalPath = `${getDatabasePath()}.restore.json`;
  let journal: RestoreJournal;
  try {
    journal = journalSchema.parse(JSON.parse(await readFile(journalPath, "utf8")));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      initializeDatabase();
      return;
    }
    throw new Error("The pending restore could not be read. Your database and recovery files have been kept.");
  }
  const files = paths(journal.id);
  recoveryPath = files.recovery;
  try {
    if (journal.phase !== "ready" || (await checksum(files.candidate)) !== journal.checksum)
      throw new Error("Restore interrupted");
    await saveJournal({ ...journal, phase: "applying" });
    await replaceDatabase(files.candidate, journal.id);
    initializeDatabase();
    setLastOpenedOrganizationId(null);
    await removeRestoreJournal(journalPath);
    publish({
      status: "restored",
      hasRecoveryCopy: true,
      message: "Your backup was restored. A recovery copy of the previous data has been kept.",
    });
  } catch {
    closeDatabase();
    await replaceDatabase(files.recovery, journal.id);
    initializeDatabase();
    await removeRestoreJournal(journalPath);
    publish({
      status: "error",
      hasRecoveryCopy: true,
      message: "The restore could not be completed. Your previous data was recovered and is ready to use.",
    });
  }
  await rm(files.stage, { recursive: true, force: true }).catch(() => undefined);
}

function parentWindow(event: Electron.IpcMainInvokeEvent) {
  return BrowserWindow.fromWebContents(event.sender) ?? undefined;
}

function fail(message: string) {
  return publish({
    status: "error",
    percent: null,
    selectionId: null,
    message,
    hasRecoveryCopy: Boolean(recoveryPath),
  });
}

async function createBackup(event: Electron.IpcMainInvokeEvent) {
  if (busy) return state;
  busy = true;
  let temp: string | undefined;
  try {
    const options: Electron.SaveDialogOptions = {
      title: "Create TenderLayer backup",
      defaultPath: path.join(
        app.getPath("documents"),
        `TenderLayer-${new Date().toISOString().slice(0, 10)}.tenderlayer-backup`,
      ),
      filters: [{ name: "TenderLayer backup", extensions: ["tenderlayer-backup"] }],
      properties: ["createDirectory", "showOverwriteConfirmation"],
    };
    const parent = parentWindow(event);
    const result = parent ? await dialog.showSaveDialog(parent, options) : await dialog.showSaveDialog(options);
    if (result.canceled || !result.filePath) return state;
    const destination = result.filePath.endsWith(".tenderlayer-backup")
      ? result.filePath
      : `${result.filePath}.tenderlayer-backup`;
    if (
      destination !== result.filePath &&
      (await stat(destination).then(
        () => true,
        (error: NodeJS.ErrnoException) => {
          if (error.code === "ENOENT") return false;
          throw error;
        },
      ))
    ) {
      const confirmation: Electron.MessageBoxOptions = {
        type: "warning",
        title: "Replace existing backup?",
        message: `A backup named “${path.basename(destination)}” already exists.`,
        detail: "Replacing it will overwrite that backup file. Your current app data will not change.",
        buttons: ["Cancel", "Replace backup"],
        defaultId: 0,
        cancelId: 0,
        noLink: true,
      };
      const answer = parent
        ? await dialog.showMessageBox(parent, confirmation)
        : await dialog.showMessageBox(confirmation);
      if (answer.response !== 1) return state;
    }
    const relative = path.relative(app.getPath("userData"), destination);
    if (
      (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative)) ||
      path.resolve(destination) === path.resolve(getDatabasePath())
    ) {
      return fail(
        "Save your backup outside TenderLayer’s application data folder, such as Documents or an external drive.",
      );
    }
    await discardSelection();
    publish({ status: "exporting", percent: 0, details: null, selectionId: null, message: null });
    temp = `${destination}.${randomUUID()}.tmp`;
    const handle = await open(temp, "wx", 0o600);
    await handle.close();
    await getSqliteClient().backup(temp, {
      progress: ({ totalPages, remainingPages }) => {
        const percent = Math.min(95, Math.floor((1 - remainingPages / Math.max(1, totalPages)) * 95));
        if (percent !== state.percent) publish({ percent });
        return 100;
      },
    });
    const details = finishBackup(temp, path.basename(destination));
    await syncFile(temp);
    await rename(temp, destination);
    temp = undefined;
    await syncDirectory(path.dirname(destination));
    exportPath = destination;
    return publish({ status: "exported", percent: 100, details });
  } catch {
    return fail(
      "The backup could not be saved. Check the available disk space and folder permissions, then try again. Your current data has not changed.",
    );
  } finally {
    if (temp) await rm(temp, { force: true }).catch(() => undefined);
    busy = false;
  }
}

async function inspectBackup(event: Electron.IpcMainInvokeEvent) {
  if (busy) return state;
  busy = true;
  let id: string | undefined;
  try {
    const options: Electron.OpenDialogOptions = {
      title: "Choose a TenderLayer backup",
      properties: ["openFile"],
      filters: [{ name: "TenderLayer backup", extensions: ["tenderlayer-backup"] }],
    };
    const parent = parentWindow(event);
    const result = parent ? await dialog.showOpenDialog(parent, options) : await dialog.showOpenDialog(options);
    if (result.canceled || !result.filePaths[0]) return state;
    await discardSelection();
    publish({ status: "inspecting", percent: null, details: null, selectionId: null, message: null });
    id = randomUUID();
    const files = paths(id);
    await mkdir(files.stage, { mode: 0o700 });
    await copyFile(result.filePaths[0], files.candidate);
    await chmod(files.candidate, 0o600);
    const details = prepareBackup(files.candidate, path.basename(result.filePaths[0]));
    selection = { id, checksum: await checksum(files.candidate) };
    return publish({ status: "ready", details, selectionId: id });
  } catch (error) {
    if (id) await rm(paths(id).stage, { recursive: true, force: true }).catch(() => undefined);
    // Only messages authored by the backup validator may cross IPC; SQLite and filesystem errors can contain paths or data.
    const message =
      error instanceof Error && /^(This backup|Choose a TenderLayer)/.test(error.message)
        ? error.message
        : "This file could not be opened as a valid TenderLayer backup. It may be damaged or inaccessible. Your current data has not changed.";
    return fail(message);
  } finally {
    busy = false;
  }
}

async function restoreBackup(id: string) {
  if (busy || !selection || selection.id !== id || state.status !== "ready") return state;
  busy = true;
  setDatabaseMaintenance(true);
  const files = paths(id);
  let journalSaved = false;
  try {
    publish({ status: "restoring", percent: null, message: null });
    if ((await checksum(files.candidate)) !== selection.checksum) throw new Error("Backup changed");
    await mkdir(path.dirname(files.recovery), { recursive: true, mode: 0o700 });
    const handle = await open(files.recovery, "wx", 0o600);
    await handle.close();
    await getSqliteClient().backup(files.recovery);
    finishBackup(files.recovery, path.basename(files.recovery));
    await syncFile(files.recovery);
    await syncDirectory(path.dirname(files.recovery));
    await syncFile(files.candidate);
    recoveryPath = files.recovery;
    // Track the attempt before writing: a failure after rename must not leave an unnoticed pending restore.
    journalSaved = true;
    await saveJournal({ id, checksum: selection.checksum, phase: "ready" });
    // The development launcher owns Vite; ask it to restart Electron without shutting down the renderer server.
    const developmentRestart = !app.isPackaged && Boolean(process.env.VITE_DEV_SERVER_URL);
    if (!developmentRestart) app.relaunch();
    closeDatabase();
    restartScheduled = true;
    publish({ status: "restarting", hasRecoveryCopy: true, selectionId: null });
    setTimeout(() => app.exit(developmentRestart ? 75 : 0), 300);
    return state;
  } catch {
    if (journalSaved) {
      try {
        await rm(files.journal, { force: true });
        await rm(`${files.journal}.tmp`, { force: true });
        await syncDirectory(path.dirname(files.journal));
      } catch {
        // Do not accept new writes while a restore might still be scheduled on disk.
        closeDatabase();
        restartScheduled = true;
        dialog.showErrorBox(
          "Restore needs recovery",
          "TenderLayer couldn’t clear the pending restore and will close to protect your data. Your database and recovery copy have been kept. Reopen TenderLayer to complete recovery.",
        );
        app.exit(1);
        return state;
      }
    }
    setDatabaseMaintenance(false);
    busy = false;
    return fail(
      "The restore could not be prepared. Your current data has not changed. Check disk space and permissions, then choose the backup again.",
    );
  }
}

export function registerBackupIpcHandlers() {
  ipcMain.handle(backupIpcChannels.get, (event) => {
    assertTrustedSender(event);
    return state;
  });
  ipcMain.handle(backupIpcChannels.create, (event) => {
    assertTrustedSender(event);
    return createBackup(event);
  });
  ipcMain.handle(backupIpcChannels.inspect, (event) => {
    assertTrustedSender(event);
    return inspectBackup(event);
  });
  ipcMain.handle(backupIpcChannels.restore, (event, id: unknown) => {
    assertTrustedSender(event);
    return restoreBackup(z.uuid().parse(id));
  });
  ipcMain.handle(backupIpcChannels.reset, async (event) => {
    assertTrustedSender(event);
    if (busy) return state;
    busy = true;
    try {
      await discardSelection();
      return publish({ status: "idle", percent: null, details: null, selectionId: null, message: null });
    } catch {
      return fail(
        "The selected backup couldn’t be cleared. Your current data has not changed. Close and reopen TenderLayer before trying again.",
      );
    } finally {
      busy = false;
    }
  });
  ipcMain.handle(backupIpcChannels.reveal, async (event, target: unknown) => {
    assertTrustedSender(event);
    const selected = z.enum(["export", "recovery"]).parse(target);
    const file = selected === "export" ? exportPath : recoveryPath;
    if (!file) throw new Error("No backup file is available");
    try {
      await stat(file);
      shell.showItemInFolder(file);
    } catch {
      throw new Error("The backup file could not be found");
    }
  });
  app.on("before-quit", (event) => {
    if (busy && !restartScheduled) event.preventDefault();
  });
  app.on("browser-window-created", (_event, window) => {
    window.on("close", (event) => {
      if (busy && !restartScheduled) event.preventDefault();
    });
  });
}
