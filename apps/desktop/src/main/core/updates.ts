import { accessSync, constants, existsSync, statSync } from "node:fs";
import path from "node:path";

import Store from "electron-store";
import { app, BrowserWindow, ipcMain, powerMonitor } from "electron/main";
import gt from "semver/functions/gt.js";

import { updateIpcChannels, type UpdateChannel, type UpdateState } from "@shared/contracts/updates";

import { isBackupBusy } from "./backups.js";
import { assertTrustedSender } from "./ipc-security.js";
import { createUpdater, selectDownloadCache } from "./update-cache.js";

export function initializeUpdates(disabled = false) {
  const autoUpdater = createUpdater();
  const version = app.getVersion();
  const prerelease = version.split("+")[0]?.split("-")[1]?.split(".")[0];
  const channel: UpdateChannel = prerelease === "alpha" || prerelease === "beta" ? prerelease : "latest";
  const enabled =
    !disabled &&
    app.isPackaged &&
    (process.platform === "darwin" || process.platform === "win32") &&
    (!prerelease || prerelease === "alpha" || prerelease === "beta") &&
    existsSync(path.join(process.resourcesPath, "app-update.yml"));
  let unavailableMessage: string | null = null;
  if (!enabled) {
    unavailableMessage =
      "Update checks are unavailable in this build. Install the latest version from TenderLayer’s GitHub Releases.";
    if (!app.isPackaged) {
      unavailableMessage =
        "Update checks are available in the installed TenderLayer app. Development builds cannot download or install app updates.";
    }
  }
  let state: UpdateState = {
    revision: 0,
    status: enabled ? "idle" : "disabled",
    currentVersion: version,
    channel,
    version: null,
    readyVersion: null,
    percent: 0,
    message: unavailableMessage,
    remindAt: null,
    reminderId: 0,
    checkRequestId: 0,
  };
  const reminders = enabled
    ? new Store<{ version: string; remindAt: number; alternate: boolean }>({
        name: "update-reminders",
        clearInvalidConfig: true,
        defaults: { version: "", remindAt: 0, alternate: false },
        schema: {
          version: { type: "string" },
          remindAt: { type: "number", minimum: 0 },
          alternate: { type: "boolean" },
        },
      })
    : null;
  if (reminders && reminders.get("version") === version) reminders.clear();
  let alternate = reminders?.get("alternate") ?? false;
  let operation: Promise<void> | null = null;
  let downloadedFile: string | null = null;
  let nextCheckRequestId = 0;

  function update(patch: Partial<UpdateState>) {
    state = { ...state, ...patch, revision: state.revision + 1 };
    for (const window of BrowserWindow.getAllWindows()) {
      if (!window.webContents.isDestroyed()) window.webContents.send(updateIpcChannels.changed, state);
    }
  }

  function fail() {
    // Upstream errors can contain feed URLs or other request details. Keep them out of IPC and logs.
    switch (state.status) {
      case "installing":
        if (recoverMissingDownload()) return;
        update({
          status: "downloaded",
          message:
            "The update couldn’t be installed. Try restarting again or download the installer from GitHub Releases.",
        });
        return;
      case "downloading":
        update({
          status: "available",
          percent: 0,
          message: `Version ${state.version} couldn’t be downloaded. Check your connection and try again.`,
        });
        return;
      default:
        if (state.readyVersion && hasDownloadedFile()) {
          update({
            status: "downloaded",
            version: state.readyVersion,
            percent: 100,
            message: `Couldn’t check for newer updates. Version ${state.readyVersion} is still ready to install.`,
          });
          return;
        }
        update({ status: "error", message: "Couldn’t check for updates. Check your connection and try again later." });
    }
  }

  function hasDownloadedFile() {
    if (!downloadedFile) return false;
    try {
      accessSync(downloadedFile, constants.R_OK);
      const file = statSync(downloadedFile);
      return file.isFile() && file.size > 0;
    } catch {
      return false;
    }
  }

  function recoverMissingDownload() {
    if (!state.readyVersion || state.status === "downloading") return false;
    if (hasDownloadedFile()) return false;
    downloadedFile = null;
    reminders?.clear();
    update({
      status: state.status === "available" ? "available" : "error",
      readyVersion: null,
      percent: 0,
      remindAt: null,
      message: "The downloaded update is no longer available. Check for updates or download again to continue.",
    });
    return true;
  }

  async function run(action: () => Promise<unknown>) {
    if (!enabled || operation) return state;
    operation = (async () => {
      try {
        await action();
      } catch {
        // An error after update-downloaded can be cache housekeeping, not a failed install handoff.
        if (state.status === "checking" || state.status === "downloading") fail();
      }
    })();
    try {
      await operation;
    } finally {
      operation = null;
    }
    return state;
  }

  function maybeRemind() {
    if (state.status !== "downloaded" || recoverMissingDownload()) return;
    if (state.remindAt === null || Date.now() < state.remindAt) return;
    if (!BrowserWindow.getFocusedWindow()) return;
    update({ remindAt: null, reminderId: state.reminderId + 1 });
  }

  function defer() {
    if (state.status !== "downloaded" || !state.version) return state;
    if (recoverMissingDownload()) return state;
    const remindAt = Date.now() + 3 * 60 * 60 * 1000;
    reminders?.set({ version: state.version, remindAt, alternate });
    update({ remindAt });
    return state;
  }

  function download() {
    if (state.status !== "available" || operation || !state.version) return Promise.resolve(state);
    const target = state.version;
    return run(async () => {
      const cachedVersion = reminders?.get("version");
      const replacing = Boolean(state.readyVersion || (cachedVersion && cachedVersion !== target));
      const nextAlternate = replacing ? !alternate : alternate;
      update({ status: "downloading", percent: 0, message: null });
      const cache = selectDownloadCache(autoUpdater, nextAlternate);
      let completedFile: string | undefined;
      const ready = (info: { downloadedFile: string }) => {
        completedFile = info.downloadedFile;
      };
      autoUpdater.once("update-downloaded", ready);
      try {
        await autoUpdater.downloadUpdate();
      } finally {
        autoUpdater.removeListener("update-downloaded", ready);
        if (!completedFile) {
          cache.restore();
          fail();
          recoverMissingDownload();
        } else {
          downloadedFile = completedFile;
          alternate = nextAlternate;
          const remindAt = cachedVersion === target ? reminders?.get("remindAt") : 0;
          update({ status: "downloaded", readyVersion: target, percent: 100, remindAt: remindAt || null });
          reminders?.set({ version: target, remindAt: remindAt ?? 0, alternate });
          if (replacing) await cache.retire();
          maybeRemind();
        }
      }
    });
  }

  async function check(checkRequestId = 0) {
    if (!enabled) return state;
    if (operation || state.status === "installing" || state.status === "downloading") {
      if (checkRequestId) update({ checkRequestId });
      return state;
    }
    recoverMissingDownload();
    const next = await run(async () => {
      update({ status: "checking", message: null, ...(checkRequestId ? { checkRequestId } : {}) });
      const result = await autoUpdater.checkForUpdates();
      const candidate = result?.isUpdateAvailable ? result.updateInfo.version : null;
      recoverMissingDownload();
      const { readyVersion } = state;
      if (readyVersion && (!candidate || !gt(candidate, readyVersion))) {
        update({ status: "downloaded", version: readyVersion, percent: 100 });
      } else if (candidate) {
        update({ status: "available", version: candidate, percent: 0, message: null });
      } else {
        update({ status: "idle", version: null, readyVersion: null, percent: 0, message: "You’re up to date." });
      }
    });
    // Only reuse a previously requested download when the feed still points to that exact version.
    if (next.status === "available" && next.version === reminders?.get("version")) return download();
    return next;
  }

  function checkManually() {
    return check(++nextCheckRequestId);
  }

  if (enabled) {
    autoUpdater.autoDownload = false;
    autoUpdater.autoInstallOnAppQuit = false;
    autoUpdater.channel = channel;
    autoUpdater.allowPrerelease = channel !== "latest";
    // Setting channel enables downgrades upstream. Our app never installs an older version.
    autoUpdater.allowDowngrade = false;
    autoUpdater.logger = null;
    autoUpdater.on("download-progress", (info) => {
      const percent = Number.isFinite(info.percent) ? Math.max(0, Math.min(100, Math.floor(info.percent))) : 0;
      if (percent !== state.percent) update({ percent });
    });
    // Checks and downloads reject their promises too. Only installation reports errors out of band.
    autoUpdater.on("error", () => {
      if (state.status === "installing") fail();
    });

    const startup = setTimeout(() => void check(), 15_000);
    const interval = setInterval(() => void check(), 60 * 60 * 1000);
    const reminderInterval = setInterval(maybeRemind, 60_000);
    app.on("browser-window-focus", maybeRemind);
    powerMonitor.on("resume", maybeRemind);
    startup.unref();
    interval.unref();
    reminderInterval.unref();
    app.once("will-quit", () => {
      clearTimeout(startup);
      clearInterval(interval);
      clearInterval(reminderInterval);
      app.removeListener("browser-window-focus", maybeRemind);
      powerMonitor.removeListener("resume", maybeRemind);
    });
  }

  ipcMain.handle(updateIpcChannels.get, (event) => {
    assertTrustedSender(event);
    recoverMissingDownload();
    return state;
  });
  ipcMain.handle(updateIpcChannels.check, (event) => {
    assertTrustedSender(event);
    return checkManually();
  });
  ipcMain.handle(updateIpcChannels.acknowledgeCheck, (event, requestId: unknown) => {
    assertTrustedSender(event);
    if (typeof requestId !== "number" || !Number.isSafeInteger(requestId) || requestId <= 0) {
      throw new Error("Invalid update check request");
    }
    if (state.checkRequestId === requestId) update({ checkRequestId: 0 });
    return state;
  });
  ipcMain.handle(updateIpcChannels.download, (event) => {
    assertTrustedSender(event);
    return download();
  });
  ipcMain.handle(updateIpcChannels.defer, (event) => {
    assertTrustedSender(event);
    return defer();
  });
  ipcMain.handle(updateIpcChannels.install, (event, requestedVersion: unknown) => {
    assertTrustedSender(event);
    if (operation || (state.status !== "downloaded" && state.status !== "available")) return state;
    if (!state.readyVersion || requestedVersion !== state.readyVersion) return state;
    if (isBackupBusy()) {
      update({ message: "Finish the backup or restore before installing an update." });
      return state;
    }
    if (recoverMissingDownload()) return state;
    // Restart is explicitly confirmed in the renderer's update dialog.
    update({ status: "installing", version: state.readyVersion, message: null, remindAt: null });
    try {
      autoUpdater.quitAndInstall(false, true);
    } catch {
      fail();
    }
    return state;
  });

  return {
    enabled,
    checkFromMenu() {
      void checkManually();
    },
  };
}
