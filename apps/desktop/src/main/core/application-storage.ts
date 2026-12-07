import { mkdirSync } from "node:fs";
import path from "node:path";

import { app } from "electron/main";

export function configureApplicationStorage() {
  if (app.isPackaged) return;

  const directory = path.join(app.getPath("appData"), "TenderLayer-Dev");
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  app.setName("TenderLayer-Dev");
  app.setPath("userData", directory);
  app.setPath("sessionData", directory);
}
