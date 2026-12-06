import { app, Menu, type MenuItemConstructorOptions } from "electron/main";

import { isMacOS } from "@shared/platform";

export function initializeApplicationMenu(canCheckForUpdates: boolean, checkForUpdates: () => void) {
  const mac = isMacOS(process.platform);
  const checkUpdates: MenuItemConstructorOptions = {
    label: "Check for Updates…",
    enabled: canCheckForUpdates,
    click: checkForUpdates,
  };
  const template: MenuItemConstructorOptions[] = [];

  if (mac) {
    template.push({
      role: "appMenu",
      submenu: [
        { role: "about" },
        { type: "separator" },
        checkUpdates,
        { type: "separator" },
        { role: "services" },
        { type: "separator" },
        { role: "hide" },
        { role: "hideOthers" },
        { role: "unhide" },
        { type: "separator" },
        { role: "quit" },
      ],
    });
  }

  const viewItems: MenuItemConstructorOptions[] = [];
  if (!app.isPackaged) viewItems.push({ role: "reload" }, { role: "forceReload" });
  viewItems.push(
    { role: "toggleDevTools" },
    { type: "separator" },
    { role: "resetZoom" },
    { role: "zoomIn" },
    { role: "zoomOut" },
    { type: "separator" },
    { role: "togglefullscreen" },
  );
  template.push(
    { role: "fileMenu" },
    { role: "editMenu" },
    { role: "viewMenu", submenu: viewItems },
    { role: "windowMenu" },
  );
  if (!mac) template.push({ role: "help", submenu: [checkUpdates] });
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}
