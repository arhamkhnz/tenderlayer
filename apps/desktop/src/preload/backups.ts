import { ipcRenderer, type IpcRendererEvent } from "electron/renderer";

import { backupIpcChannels, type BackupsApi, type BackupState } from "@shared/contracts/backups";

export const backupsApi = {
  get: () => ipcRenderer.invoke(backupIpcChannels.get) as Promise<BackupState>,
  create: () => ipcRenderer.invoke(backupIpcChannels.create) as Promise<BackupState>,
  inspect: () => ipcRenderer.invoke(backupIpcChannels.inspect) as Promise<BackupState>,
  restore: (selectionId) => ipcRenderer.invoke(backupIpcChannels.restore, selectionId) as Promise<BackupState>,
  reset: () => ipcRenderer.invoke(backupIpcChannels.reset) as Promise<BackupState>,
  reveal: (target) => ipcRenderer.invoke(backupIpcChannels.reveal, target) as Promise<void>,
  onChange: (listener) => {
    const receive = (_event: IpcRendererEvent, state: BackupState) => listener(state);
    ipcRenderer.on(backupIpcChannels.changed, receive);
    return () => ipcRenderer.removeListener(backupIpcChannels.changed, receive);
  },
} satisfies BackupsApi;
