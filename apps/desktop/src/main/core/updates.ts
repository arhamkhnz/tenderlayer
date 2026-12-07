import { accessSync, constants, existsSync, statSync } from "node:fs";
import path from "node:path";

import Store from "electron-store";
import electronUpdater from "electron-updater";
import { app, BrowserWindow, ipcMain, powerMonitor } from "electron/main";

import { updateIpcChannels, type UpdateChannel, type UpdateState } from "@shared/contracts/updates";

import { isBackupBusy } from "./backups.js";
import { assertTrustedSender } from "./ipc-security.js";

export function initializeUpdates(disabled = false) {
  const { autoUpdater } = electronUpdater;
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
    percent: 0,
    message: unavailableMessage,
    remindAt: null,
    reminderId: 0,
    checkRequestId: 0,
  };
  const reminders = enabled
    ? new Store<{ version: string; remindAt: number }>({
        name: "update-reminders",
        clearInvalidConfig: true,
        defaults: { version: "", remindAt: 0 },
        schema: { version: { type: "string" }, remindAt: { type: "number", minimum: 0 } },
      })
    : null;
  if (reminders && reminders.get("version") === version) reminders.clear();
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
          message: "The update couldn’t be downloaded. Check your connection and try again.",
        });
        return;
      default:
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
    if (state.status !== "downloaded" && state.status !== "installing") return false;
    if (hasDownloadedFile()) return false;
    downloadedFile = null;
    reminders?.clear();
    update({
      status: "available",
      percent: 0,
      remindAt: null,
      message: "The downloaded update is no longer available. Download it again to continue.",
    });
    return true;
  }

  async function run(action: () => Promise<unknown>) {
    if (!enabled || operation) return state;
    operation = (async () => {
      try {
        await action();
      } catch {
        // The error event can report the same failure before the promise rejects.
        if (!state.message) fail();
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
    reminders?.set({ version: state.version, remindAt });
    update({ remindAt });
    return state;
  }

  function download() {
    if (state.status !== "available" || operation) return Promise.resolve(state);
    return run(async () => {
      downloadedFile = null;
      update({ status: "downloading", percent: 0, message: null });
      await autoUpdater.downloadUpdate();
    });
  }

  async function check() {
    if (state.status === "downloading" || state.status === "installing") return state;
    if (recoverMissingDownload()) return state;
    if (state.status === "downloaded") return state;
    const next = await run(() => autoUpdater.checkForUpdates());
    // Revalidate the cached payload after relaunch if the user downloaded it previously.
    if (next.status === "available" && next.version === reminders?.get("version")) return download();
    return next;
  }

  async function checkManually() {
    if (!enabled) return state;
    const checkRequestId = ++nextCheckRequestId;
    // Open native-menu checks in the checking state instead of briefly showing the previous result.
    if (!operation && ["idle", "error", "available"].includes(state.status)) {
      update({ checkRequestId, status: "checking", message: null });
    } else {
      update({ checkRequestId });
    }
    return check();
  }

  if (enabled) {
    autoUpdater.autoDownload = false;
    autoUpdater.autoInstallOnAppQuit = false;
    autoUpdater.channel = channel;
    autoUpdater.allowPrerelease = channel !== "latest";
    // Setting channel enables downgrades upstream. Our app never installs an older version.
    autoUpdater.allowDowngrade = false;
    autoUpdater.logger = null;
    autoUpdater.on("checking-for-update", () => update({ status: "checking", message: null }));
    autoUpdater.on("update-not-available", () =>
      update({ status: "idle", version: null, percent: 0, message: "You’re up to date." }),
    );
    autoUpdater.on("update-available", (info) =>
      update({ status: "available", version: info.version, percent: 0, message: null }),
    );
    autoUpdater.on("download-progress", (info) => {
      const percent = Number.isFinite(info.percent) ? Math.max(0, Math.min(100, Math.floor(info.percent))) : 0;
      if (percent !== state.percent) update({ percent });
    });
    autoUpdater.on("update-downloaded", (info) => {
      downloadedFile = info.downloadedFile;
      const remindAt = reminders && reminders.get("version") === info.version ? reminders.get("remindAt") : 0;
      reminders?.set({ version: info.version, remindAt });
      update({ status: "downloaded", version: info.version, percent: 100, message: null, remindAt: remindAt || null });
      maybeRemind();
    });
    autoUpdater.on("error", fail);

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
    if (state.status === "downloaded") recoverMissingDownload();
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
  ipcMain.handle(updateIpcChannels.install, (event) => {
    assertTrustedSender(event);
    if (state.status !== "downloaded" || operation) return state;
    if (isBackupBusy()) {
      update({ message: "Finish the backup or restore before installing an update." });
      return state;
    }
    if (recoverMissingDownload()) return state;
    // Restart is explicitly confirmed in the renderer's update dialog.
    update({ status: "installing", message: null, remindAt: null });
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
