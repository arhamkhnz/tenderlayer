import { ipcRenderer, type IpcRendererEvent } from "electron/renderer";

import { updateIpcChannels, type UpdatesApi, type UpdateState } from "@shared/contracts/updates";

export const updatesApi = {
  get: () => ipcRenderer.invoke(updateIpcChannels.get) as Promise<UpdateState>,
  check: () => ipcRenderer.invoke(updateIpcChannels.check) as Promise<UpdateState>,
  acknowledgeCheck: (requestId) =>
    ipcRenderer.invoke(updateIpcChannels.acknowledgeCheck, requestId) as Promise<UpdateState>,
  download: () => ipcRenderer.invoke(updateIpcChannels.download) as Promise<UpdateState>,
  install: (version) => ipcRenderer.invoke(updateIpcChannels.install, version) as Promise<UpdateState>,
  defer: () => ipcRenderer.invoke(updateIpcChannels.defer) as Promise<UpdateState>,
  onChange: (listener) => {
    const onChange = (_event: IpcRendererEvent, state: UpdateState) => listener(state);
    ipcRenderer.on(updateIpcChannels.changed, onChange);
    return () => ipcRenderer.removeListener(updateIpcChannels.changed, onChange);
  },
} satisfies UpdatesApi;
