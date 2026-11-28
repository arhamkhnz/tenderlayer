import { ipcMain } from "electron/main";
import type { ZodError } from "zod";

import { assertTrustedSender } from "@core/ipc-security";
import {
  organizationIpcChannels,
  type OrganizationRecord,
  type SaveOrganizationResult,
} from "@shared/contracts/organizations";
import {
  createOrganizationSchema,
  deleteOrganizationSchema,
  renameOrganizationSchema,
} from "@shared/schemas/organizations";

import { createOrganization } from "./create-organization.js";
import { deleteOrganization } from "./delete-organization.js";
import { listOrganizations } from "./list-organizations.js";
import { renameOrganization } from "./rename-organization.js";

function invalidOrganizationInput(error: ZodError): SaveOrganizationResult {
  const issue = error.issues[0];
  if (issue?.path[0] === "name") {
    return { ok: false, fieldErrors: [{ field: "name", message: issue.message }] };
  }
  return { ok: false, fieldErrors: [], formError: issue?.message ?? "Invalid organization input" };
}

export function registerOrganizationIpcHandlers() {
  ipcMain.handle(organizationIpcChannels.create, (event, input: unknown): SaveOrganizationResult => {
    assertTrustedSender(event);
    const result = createOrganizationSchema.safeParse(input);
    if (!result.success) return invalidOrganizationInput(result.error);

    try {
      return createOrganization(result.data);
    } catch (error) {
      console.error("[organizations] failed to create an organization", error);
      return { ok: false, fieldErrors: [], formError: "Unable to create the organization. Please try again." };
    }
  });

  ipcMain.handle(organizationIpcChannels.rename, (event, input: unknown): SaveOrganizationResult => {
    assertTrustedSender(event);
    const result = renameOrganizationSchema.safeParse(input);
    if (!result.success) return invalidOrganizationInput(result.error);

    try {
      return renameOrganization(result.data);
    } catch (error) {
      console.error("[organizations] failed to rename an organization", error);
      return { ok: false, fieldErrors: [], formError: "Unable to rename the organization. Please try again." };
    }
  });

  ipcMain.handle(organizationIpcChannels.delete, (event, input: unknown): boolean => {
    assertTrustedSender(event);
    const result = deleteOrganizationSchema.safeParse(input);
    if (!result.success) throw new Error("Invalid organization input");

    try {
      return deleteOrganization(result.data);
    } catch (error) {
      console.error("[organizations] failed to delete an organization", error);
      throw new Error("Could not delete the organization");
    }
  });

  ipcMain.handle(organizationIpcChannels.list, (event): OrganizationRecord[] => {
    assertTrustedSender(event);
    try {
      return listOrganizations();
    } catch (error) {
      console.error("[organizations] failed to list organizations", error);
      throw new Error("Could not load organizations");
    }
  });
}
