import { shell } from "electron";
import { app, BrowserWindow, nativeTheme } from "electron/main";

import { windowStateIpcChannels } from "@shared/contracts/window-state";
import { isMacOS } from "@shared/platform";
import { supportEmail } from "@shared/support";

import { isTrustedRendererUrl, preloadPath, rendererPageUrl } from "./renderer-protocol.js";

function isSafeExternalUrl(url: string) {
  if (url === `mailto:${supportEmail}`) return true;

  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

export function createMainWindow() {
  const isMac = isMacOS(process.platform);

  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    titleBarStyle: isMac ? "hiddenInset" : "default",
    titleBarOverlay: isMac ? { height: 46 } : false,
    ...(isMac
      ? {
          trafficLightPosition: {
            x: 16,
            y: 16,
          },
        }
      : {}),
    backgroundColor: nativeTheme.shouldUseDarkColors ? "#16171d" : "#ffffff",
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: preloadPath,
      sandbox: true,
    },
  });

  const notifyFullscreenChange = () => {
    if (!mainWindow.webContents.isDestroyed()) {
      mainWindow.webContents.send(windowStateIpcChannels.fullscreenChanged, mainWindow.isFullScreen());
    }
  };

  mainWindow.on("enter-full-screen", notifyFullscreenChange);
  mainWindow.on("leave-full-screen", notifyFullscreenChange);

  const showWindow = () => {
    if (!mainWindow.isDestroyed()) {
      mainWindow.show();
    }
  };

  mainWindow.once("ready-to-show", showWindow);

  if (app.isPackaged) {
    mainWindow.webContents.on("before-input-event", (event, input) => {
      if (input.type !== "keyDown") return;
      const reloadShortcut = input.key.toLowerCase() === "r" && (isMac ? input.meta : input.control);
      if (reloadShortcut || input.key === "F5") event.preventDefault();
    });
  }

  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!isTrustedRendererUrl(url)) {
      event.preventDefault();
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url)) {
      void shell.openExternal(url).catch((error) => {
        console.error("[electron] failed to open external URL", error);
      });
    }

    return { action: "deny" };
  });

  void mainWindow.loadURL(rendererPageUrl).catch((error) => {
    console.error(`[electron] failed to load renderer at ${rendererPageUrl}`, error);
    mainWindow.removeListener("ready-to-show", showWindow);
    showWindow();
  });

  return mainWindow;
}
