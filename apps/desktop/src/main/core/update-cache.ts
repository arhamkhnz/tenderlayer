import path from "node:path";

import electronUpdater from "electron-updater";
import { DownloadedUpdateHelper } from "electron-updater/out/DownloadedUpdateHelper.js";
import { app } from "electron/main";

// electron-updater 6 clears its pending directory on a checksum change or failed download.
// Keep one native updater (especially the macOS install server), but alternate its pending caches.
class MacUpdater extends electronUpdater.MacUpdater {
  swapCache(next: DownloadedUpdateHelper | null) {
    const previous = this.downloadedUpdateHelper;
    this.downloadedUpdateHelper = next;
    return previous;
  }
}

class WindowsUpdater extends electronUpdater.NsisUpdater {
  swapCache(next: DownloadedUpdateHelper | null) {
    const previous = this.downloadedUpdateHelper;
    this.downloadedUpdateHelper = next;
    return previous;
  }
}

export function createUpdater() {
  return process.platform === "darwin" ? new MacUpdater() : new WindowsUpdater();
}

export function selectDownloadCache(updater: ReturnType<typeof createUpdater>, alternate: boolean) {
  // null lets electron-updater resolve its original cache, including downloads from older builds.
  const next = alternate ? new DownloadedUpdateHelper(path.join(app.getPath("userData"), "update-cache")) : null;
  const previous = updater.swapCache(next);
  return {
    restore: () => updater.swapCache(previous),
    retire: () => previous?.clear(),
  };
}
