import { Menu, type MenuItemConstructorOptions } from "electron/main";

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

  template.push({ role: "fileMenu" }, { role: "editMenu" }, { role: "viewMenu" }, { role: "windowMenu" });
  if (!mac) template.push({ role: "help", submenu: [checkUpdates] });
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}
