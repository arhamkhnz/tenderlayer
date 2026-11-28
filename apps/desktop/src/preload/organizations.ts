import { ipcRenderer } from "electron/renderer";

import { organizationIpcChannels, type OrganizationsApi } from "@shared/contracts/organizations";

export const organizationsApi = {
  create: (input) =>
    ipcRenderer.invoke(organizationIpcChannels.create, input) as ReturnType<OrganizationsApi["create"]>,
  rename: (input) =>
    ipcRenderer.invoke(organizationIpcChannels.rename, input) as ReturnType<OrganizationsApi["rename"]>,
  delete: (input) =>
    ipcRenderer.invoke(organizationIpcChannels.delete, input) as ReturnType<OrganizationsApi["delete"]>,
  list: () => ipcRenderer.invoke(organizationIpcChannels.list) as ReturnType<OrganizationsApi["list"]>,
} satisfies OrganizationsApi;
