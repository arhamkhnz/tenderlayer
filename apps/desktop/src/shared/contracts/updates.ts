export type UpdateChannel = "alpha" | "beta" | "latest";
export type UpdateStatus =
  | "disabled"
  | "idle"
  | "checking"
  | "available"
  | "downloading"
  | "downloaded"
  | "installing"
  | "error";

export interface UpdateState {
  revision: number;
  status: UpdateStatus;
  currentVersion: string;
  channel: UpdateChannel;
  version: string | null;
  readyVersion: string | null;
  percent: number;
  message: string | null;
  remindAt: number | null;
  reminderId: number;
  checkRequestId: number;
}

export const updateIpcChannels = {
  get: "updates:get",
  check: "updates:check",
  acknowledgeCheck: "updates:acknowledge-check",
  download: "updates:download",
  install: "updates:install",
  defer: "updates:defer",
  changed: "updates:changed",
} as const;

export interface UpdatesApi {
  get: () => Promise<UpdateState>;
  check: () => Promise<UpdateState>;
  acknowledgeCheck: (requestId: number) => Promise<UpdateState>;
  download: () => Promise<UpdateState>;
  install: (version: string) => Promise<UpdateState>;
  defer: () => Promise<UpdateState>;
  onChange: (listener: (state: UpdateState) => void) => () => void;
}
