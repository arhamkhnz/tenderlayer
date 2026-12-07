export interface BackupDetails {
  fileName: string;
  createdAt: string;
  appVersion: string;
  organizations: number;
  departments: number;
  contracts: number;
  employees: number;
}

export type BackupStatus =
  | "idle"
  | "exporting"
  | "inspecting"
  | "ready"
  | "restoring"
  | "restarting"
  | "exported"
  | "restored"
  | "error";

export interface BackupState {
  revision: number;
  status: BackupStatus;
  percent: number | null;
  details: BackupDetails | null;
  selectionId: string | null;
  message: string | null;
  hasRecoveryCopy: boolean;
}

export const backupIpcChannels = {
  get: "backups:get",
  create: "backups:create",
  inspect: "backups:inspect",
  restore: "backups:restore",
  reset: "backups:reset",
  reveal: "backups:reveal",
  changed: "backups:changed",
} as const;

export interface BackupsApi {
  get: () => Promise<BackupState>;
  create: () => Promise<BackupState>;
  inspect: () => Promise<BackupState>;
  restore: (selectionId: string) => Promise<BackupState>;
  reset: () => Promise<BackupState>;
  reveal: (target: "export" | "recovery") => Promise<void>;
  onChange: (listener: (state: BackupState) => void) => () => void;
}
