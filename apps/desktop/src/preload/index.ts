import { contextBridge } from "electron/renderer";

import type { ElectronApi, ElectronPlatform } from "@shared/electron-api";

import { backupsApi } from "./backups.js";
import { contractsApi } from "./contracts.js";
import { departmentsApi } from "./departments.js";
import { employeesApi } from "./employees.js";
import { organizationsApi } from "./organizations.js";
import { preferencesApi } from "./preferences.js";
import { updatesApi } from "./updates.js";
import { windowStateApi } from "./window-state.js";

const electronApi = {
  backups: backupsApi,
  platform: process.platform as ElectronPlatform,
  versions: {
    chrome: process.versions.chrome,
    electron: process.versions.electron,
    node: process.versions.node,
  },
  contracts: contractsApi,
  departments: departmentsApi,
  employees: employeesApi,
  organizations: organizationsApi,
  preferences: preferencesApi,
  windowState: windowStateApi,
  updates: updatesApi,
} satisfies ElectronApi;

contextBridge.exposeInMainWorld("electronAPI", electronApi);
