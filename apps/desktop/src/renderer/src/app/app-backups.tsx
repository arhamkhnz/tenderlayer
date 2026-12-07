import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { DatabaseIcon, FileCheckIcon } from "@keyline-icons/react";
import { Link } from "@tanstack/react-router";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@tenderlayer/ui/components/alert-dialog";
import { Button, buttonVariants } from "@tenderlayer/ui/components/button";
import { DropdownMenuItem } from "@tenderlayer/ui/components/dropdown-menu";
import { Spinner } from "@tenderlayer/ui/components/spinner";

import type { BackupsApi, BackupDetails, BackupState, BackupStatus } from "@shared/contracts/backups";

import { BackupsContext } from "./backups";

const restartMessage = import.meta.env.DEV
  ? "Backup & restore needs a full app restart. Stop and restart the dev server to load the updated desktop connection."
  : "Backup & restore is unavailable. Fully close and reopen TenderLayer, then try again.";

type BackupDialogStatus = Exclude<BackupStatus, "idle">;

const titles: Record<BackupDialogStatus, string> = {
  exporting: "Creating backup",
  inspecting: "Checking backup",
  ready: "Restore backup?",
  restoring: "Preparing restore",
  restarting: "Restarting TenderLayer",
  exported: "Backup saved",
  restored: "Backup restored",
  error: "Backup & restore",
};

const descriptions: Record<BackupDialogStatus, string> = {
  exporting: "Your saved records are being copied to a backup file.",
  inspecting: "Checking the file’s integrity and compatibility. Your current data is unchanged.",
  ready: "This replaces all current organizations and records. Data won’t be merged.",
  restoring: "Saving a recovery copy of your current data before the app restarts.",
  restarting: "Your backup will be restored when TenderLayer opens again.",
  exported: "All your organizations and records were saved successfully.",
  restored: "Your organizations and records are ready to use.",
  error: "Review the details below before trying again.",
};

function BackupFileDetails({ details, showDate }: { details: BackupDetails; showDate: boolean }) {
  return (
    <div className="flex flex-col gap-1 text-sm">
      <div className="flex items-start gap-1.5">
        <FileCheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        <p className="min-w-0 wrap-anywhere">{details.fileName}</p>
      </div>
      {showDate && (
        <time dateTime={details.createdAt} className="text-xs text-muted-foreground">
          {new Date(details.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
        </time>
      )}
    </div>
  );
}

export function AppBackupsProvider({ children }: { children: ReactNode }) {
  const backups: BackupsApi | undefined = window.electronAPI?.backups;
  const [state, setState] = useState<BackupState | null>(null);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const resetting = useRef(false);
  const latestRevision = useRef(-1);

  const receive = useCallback((next: BackupState) => {
    if (next.revision <= latestRevision.current) return;
    latestRevision.current = next.revision;
    setState(next);
    setOpen(next.status !== "idle");
  }, []);

  useEffect(() => {
    if (!backups) return;
    let active = true;
    const accept = (next: BackupState) => {
      if (active) receive(next);
    };
    const unsubscribe = backups.onChange(accept);
    void backups
      .get()
      .then(accept)
      .catch(() => {
        if (active) setRequestError("Couldn’t connect to Backup & restore. Restart TenderLayer and try again.");
      });
    return () => {
      active = false;
      unsubscribe();
    };
  }, [backups, receive]);

  const status = state?.status ?? "idle";
  const dialogStatus = status === "idle" ? "error" : status;
  const busy =
    pending || status === "exporting" || status === "inspecting" || status === "restoring" || status === "restarting";
  let connectionMessage: string | null = null;
  if (!backups) connectionMessage = restartMessage;
  else if (!state) connectionMessage = requestError;

  useEffect(() => {
    if (open && !busy) closeButton.current?.focus();
  }, [open, busy, status]);

  async function run(operation: (api: BackupsApi) => Promise<BackupState>) {
    if (busy || resetting.current) return;
    if (!backups) {
      setRequestError(restartMessage);
      setOpen(true);
      return;
    }
    setPending(true);
    setRequestError(null);
    try {
      receive(await operation(backups));
    } catch {
      setRequestError(
        "Couldn’t complete this request. Close this dialog and try again. If TenderLayer is restarting, wait for it to reopen.",
      );
      setOpen(true);
    } finally {
      setPending(false);
    }
  }

  function close() {
    if (busy) return;
    setOpen(false);
    setRequestError(null);
    if (!backups) return;
    resetting.current = true;
    void backups
      .reset()
      .then(receive)
      .catch(() => undefined)
      .finally(() => {
        resetting.current = false;
      });
  }

  function reveal(target: "export" | "recovery") {
    if (!backups) {
      setRequestError(restartMessage);
      return;
    }
    void backups
      .reveal(target)
      .catch(() => setRequestError("Couldn’t show this file in its folder. It may have been moved or removed."));
  }

  return (
    <BackupsContext.Provider
      value={{
        canStart: Boolean(backups && state && !busy),
        message: connectionMessage,
        create: () => void run((api) => api.create()),
        inspect: () => void run((api) => api.inspect()),
      }}
    >
      {children}
      <AlertDialog
        open={open}
        onOpenChange={(next, eventDetails) => {
          if (!next && busy) {
            eventDetails.cancel();
            return;
          }
          if (next) setOpen(true);
          else close();
        }}
      >
        <AlertDialogContent
          initialFocus={closeButton}
          className="max-h-[calc(100dvh-3rem)] w-[calc(100%-3rem)] overflow-y-auto bg-card text-card-foreground data-[size=default]:max-w-md data-[size=default]:sm:max-w-md"
        >
          <AlertDialogHeader className="flex flex-col items-start gap-1 text-left">
            <AlertDialogTitle>{titles[dialogStatus]}</AlertDialogTitle>
            <AlertDialogDescription>{descriptions[dialogStatus]}</AlertDialogDescription>
          </AlertDialogHeader>

          <div className="flex flex-col gap-4 text-sm" aria-busy={busy}>
            {state?.details && (status === "ready" || status === "exported") && (
              <BackupFileDetails details={state.details} showDate={status === "ready"} />
            )}

            {status === "ready" && (
              <p className="text-muted-foreground">
                A recovery copy will be saved first. Save your work before restarting.
              </p>
            )}

            {(status === "exporting" ||
              status === "inspecting" ||
              status === "restoring" ||
              status === "restarting") && (
              <div className="flex flex-col gap-3">
                <p className="flex items-center gap-2" role="status">
                  <Spinner aria-hidden="true" />
                  Please keep TenderLayer open until this step finishes.
                </p>
                {status === "exporting" && state?.percent !== null && (
                  <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
                    <progress
                      aria-label="Backup progress"
                      value={state?.percent ?? 0}
                      max={100}
                      className="h-2 w-full appearance-none overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700 [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-current [&::-moz-progress-bar]:bg-current"
                    />
                    <span className="text-foreground tabular-nums">{state?.percent}%</span>
                  </div>
                )}
              </div>
            )}

            {status === "exported" && (
              <p className="text-muted-foreground">Backups aren’t encrypted. Store them somewhere secure.</p>
            )}
            {state?.message && <p role={status === "error" ? "alert" : "status"}>{state.message}</p>}
            {state?.hasRecoveryCopy && (status === "restored" || status === "error") && (
              <p className="text-muted-foreground">
                To go back to the previous data, choose the recovery copy through Restore from a backup.
              </p>
            )}
            {!backups && (
              <p role="alert" className="text-destructive">
                {restartMessage}
              </p>
            )}
            {backups && requestError && (
              <p role="alert" className="text-destructive">
                {requestError}
              </p>
            )}
          </div>

          <AlertDialogFooter className="mx-0 mb-0 border-0 bg-transparent p-0">
            <Button ref={closeButton} variant="outline" disabled={busy} onClick={close}>
              {status === "ready" ? "Cancel" : "Close"}
            </Button>
            {status === "ready" && (
              <Button
                variant="destructive"
                disabled={busy || !state?.selectionId}
                onClick={() => {
                  const selectionId = state?.selectionId;
                  if (selectionId) void run((api) => api.restore(selectionId));
                }}
              >
                Restore and restart
              </Button>
            )}
            {status === "exported" && <Button onClick={() => reveal("export")}>Show in folder</Button>}
            {state?.hasRecoveryCopy && (status === "restored" || status === "error") && (
              <Button variant="outline" onClick={() => reveal("recovery")}>
                Show recovery copy
              </Button>
            )}
            {status === "error" && (
              <Button disabled={busy} onClick={() => void run((api) => api.reset())}>
                Try again
              </Button>
            )}
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </BackupsContext.Provider>
  );
}

export function BackupMenuItem() {
  return (
    <DropdownMenuItem className="gap-2 py-1.5" render={<Link to="/backups" />}>
      <DatabaseIcon aria-hidden="true" />
      <span>Backup & restore</span>
    </DropdownMenuItem>
  );
}

export function BackupWelcomeButton() {
  return (
    <Link to="/backups" className={buttonVariants({ variant: "outline" })}>
      Restore an existing backup
    </Link>
  );
}
