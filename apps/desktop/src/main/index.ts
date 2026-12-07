import { app, BrowserWindow, dialog } from "electron/main";

import { closeDatabase } from "@db/client";
import { isMacOS } from "@shared/platform";

import { initializeApplicationMenu } from "./core/application-menu.js";
import { configureApplicationStorage } from "./core/application-storage.js";
import { initializeDatabaseWithRestore } from "./core/backups.js";
import { createMainWindow } from "./core/main-window.js";
import { registerRendererProtocol, registerRendererScheme } from "./core/renderer-protocol.js";
import { configureSmokeTest, isSmokeTest, smokeTestWindow } from "./core/smoke-test.js";
import { initializeUpdates } from "./core/updates.js";
import { registerIpcHandlers } from "./modules/index.js";

if (isSmokeTest) configureSmokeTest();
else configureApplicationStorage();
registerRendererScheme();

// One app instance owns the database, restores, and update installation, including during development.
const primaryInstance = isSmokeTest || app.requestSingleInstanceLock();
if (!primaryInstance) app.quit();

app.on("second-instance", () => {
  const window = BrowserWindow.getAllWindows()[0];
  if (!window) return;
  if (window.isMinimized()) window.restore();
  window.show();
  window.focus();
});

app
  .whenReady()
  .then(async () => {
    if (!primaryInstance) return;
    try {
      await initializeDatabaseWithRestore();
    } catch (error) {
      if (!isSmokeTest) {
        dialog.showErrorBox("TenderLayer couldn’t start", "The local database couldn’t be opened or prepared.");
      }
      throw error;
    }
    registerRendererProtocol();
    registerIpcHandlers();
    const updates = initializeUpdates(isSmokeTest);
    const window = createMainWindow();
    if (isSmokeTest) {
      await smokeTestWindow(window);
      return;
    }

    initializeApplicationMenu(updates.enabled, () => {
      const window = BrowserWindow.getFocusedWindow() ?? BrowserWindow.getAllWindows()[0] ?? createMainWindow();
      if (window.isMinimized()) window.restore();
      window.show();
      window.focus();
      updates.checkFromMenu();
    });

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow();
      }
    });
  })
  .catch((error) => {
    console.error("[electron] failed to initialize the application", error);
    app.exit(1);
  });

app.on("will-quit", closeDatabase);

app.on("window-all-closed", () => {
  if (!isMacOS(process.platform)) {
    app.quit();
  }
});
