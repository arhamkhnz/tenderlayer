import type {
  CreateOrganizationInput,
  DeleteOrganizationInput,
  RenameOrganizationInput,
} from "../schemas/organizations.js";

export const organizationIpcChannels = {
  create: "organizations:create",
  rename: "organizations:rename",
  delete: "organizations:delete",
  list: "organizations:list",
} as const;

export interface OrganizationRecord {
  id: string;
  name: string;
}

export type SaveOrganizationResult =
  | { ok: true; organizationId: string }
  | { ok: false; fieldErrors: { field: "name"; message: string }[]; formError?: string };

export interface OrganizationsApi {
  create: (input: CreateOrganizationInput) => Promise<SaveOrganizationResult>;
  rename: (input: RenameOrganizationInput) => Promise<SaveOrganizationResult>;
  delete: (input: DeleteOrganizationInput) => Promise<boolean>;
  list: () => Promise<OrganizationRecord[]>;
}
