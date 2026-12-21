import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";

import { ArrowDownIcon, RefreshCwIcon, RotateCwIcon } from "@keyline-icons/react";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@tenderlayer/ui/components/alert-dialog";
import { Button } from "@tenderlayer/ui/components/button";
import { DropdownMenuItem } from "@tenderlayer/ui/components/dropdown-menu";
import { Spinner } from "@tenderlayer/ui/components/spinner";

import type { UpdateState, UpdateStatus } from "@shared/contracts/updates";

const UpdateStateContext = createContext<{
  state: UpdateState | null;
  open: boolean;
  dialogId: string;
  show: () => void;
  check: () => void;
} | null>(null);

const actionLabels: Record<UpdateStatus, string> = {
  disabled: "Check for updates",
  idle: "Check for updates",
  error: "Check for updates",
  checking: "Checking…",
  available: "Download update",
  downloading: "Downloading…",
  downloaded: "Install now",
  installing: "Restarting…",
};

const dialogTitles: Record<UpdateStatus, string> = {
  disabled: "App updates",
  idle: "You’re up to date!",
  error: "Couldn’t check for updates",
  checking: "Checking for updates…",
  available: "Update available",
  downloading: "Downloading update…",
  downloaded: "Install update?",
  installing: "Installing update…",
};

const dismissLabels: Partial<Record<UpdateStatus, string>> = {
  idle: "OK",
  available: "Later",
  downloaded: "Remind later",
};

function updateMessage(state: UpdateState, status = state.status) {
  if (status === "checking") return "Looking for a newer version of TenderLayer.";
  if (state.message) return state.message;
  switch (status) {
    case "available":
      return `Version ${state.version} is available to download.`;
    case "downloading":
      return `Downloading version ${state.version}.`;
    case "downloaded":
      return `Version ${state.version} is ready. Save your work before restarting.`;
    case "installing":
      return "Waiting to restart and install the update.";
    default:
      return "Check for a newer version of TenderLayer.";
  }
}

export function AppUpdatesProvider({ children }: { children: ReactNode }) {
  const dialogId = useId();
  const [state, setState] = useState<UpdateState | null>(null);
  const [requestError, setRequestError] = useState(false);
  const [checkPending, setCheckPending] = useState(false);
  const [open, setOpen] = useState(false);
  const handledReminder = useRef(0);
  const handledCheckRequest = useRef(0);

  const receive = useCallback((next: UpdateState) => {
    setState((current) => (!current || next.revision >= current.revision ? next : current));
  }, []);

  useEffect(() => {
    let active = true;
    const accept = (next: UpdateState) => {
      if (active) receive(next);
    };
    const unsubscribe = window.electronAPI.updates.onChange(accept);
    void window.electronAPI.updates
      .get()
      .then(accept)
      .catch(() => undefined);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [receive]);

  useEffect(() => {
    if (!state || state.checkRequestId <= handledCheckRequest.current) return;
    handledCheckRequest.current = state.checkRequestId;
    setRequestError(false);
    setOpen(true);
    void window.electronAPI.updates
      .acknowledgeCheck(state.checkRequestId)
      .then(receive)
      .catch(() => undefined);
  }, [state, receive]);

  useEffect(() => {
    if (
      !state ||
      state.status !== "downloaded" ||
      state.remindAt !== null ||
      state.reminderId <= handledReminder.current
    )
      return;
    if (open) {
      handledReminder.current = state.reminderId;
      return;
    }
    const showReminder = () => {
      // A reminder can wait until the app is foregrounded and another modal has closed.
      if (
        !document.hasFocus() ||
        document.hidden ||
        document.querySelector('[role="dialog"], [role="alertdialog"], dialog[open]')
      )
        return;
      handledReminder.current = state.reminderId;
      setOpen(true);
    };
    showReminder();
    const timer = window.setInterval(showReminder, 30_000);
    window.addEventListener("focus", showReminder);
    document.addEventListener("visibilitychange", showReminder);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", showReminder);
      document.removeEventListener("visibilitychange", showReminder);
    };
  }, [state, open]);

  const readyVersion = state?.readyVersion ?? undefined;
  const updaterStatus = state?.status ?? "disabled";
  const status =
    checkPending && ["idle", "error", "available", "downloaded"].includes(updaterStatus) ? "checking" : updaterStatus;
  const busy = status === "checking" || status === "downloading" || status === "installing";

  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) setRequestError(false);
    if (!nextOpen && state?.status === "downloaded") {
      void window.electronAPI.updates
        .defer()
        .then(receive)
        .catch(() => setRequestError(true));
    }
  }

  async function act(installVersion?: string) {
    setRequestError(false);
    try {
      const updates = window.electronAPI.updates;
      if (installVersion) receive(await updates.install(installVersion));
      else if (status === "available") receive(await updates.download());
      else receive(await updates.check());
    } catch {
      setRequestError(true);
    }
  }

  async function checkFromMenu() {
    changeOpen(true);
    setCheckPending(Boolean(state && ["idle", "error", "available", "checking", "downloaded"].includes(state.status)));
    try {
      receive(await window.electronAPI.updates.check());
    } catch {
      setRequestError(true);
    } finally {
      setCheckPending(false);
    }
  }

  return (
    <UpdateStateContext.Provider value={{ state, open, dialogId, show: () => changeOpen(true), check: checkFromMenu }}>
      {children}
      <AlertDialog open={open} onOpenChange={changeOpen}>
        {state && (
          <AlertDialogContent
            id={dialogId}
            className="w-[calc(100%-3rem)] bg-card text-card-foreground data-[size=default]:max-w-md data-[size=default]:sm:max-w-md"
          >
            <AlertDialogHeader className="flex flex-col items-start gap-1 text-left">
              <AlertDialogTitle>{requestError ? "App updates" : dialogTitles[status]}</AlertDialogTitle>
              <AlertDialogDescription>
                {status === "idle" && !requestError
                  ? `TenderLayer ${state.currentVersion} is currently the newest version available.`
                  : `Installed version ${state.currentVersion}`}
              </AlertDialogDescription>
            </AlertDialogHeader>
            {(status !== "idle" || requestError) && (
              <div className="flex flex-col gap-2 text-sm" aria-live="polite" aria-atomic="true">
                <p className="flex items-center gap-2" role="status">
                  {status === "checking" && !requestError && <Spinner aria-hidden="true" />}
                  {requestError ? "Couldn’t contact the updater. Please try again." : updateMessage(state, status)}
                </p>
                {status === "available" && readyVersion && (
                  <div className="flex flex-col items-start gap-2">
                    <p>Version {readyVersion} is already downloaded. Save your work before restarting.</p>
                    <Button variant="outline" size="sm" onClick={() => void act(readyVersion)}>
                      Install {readyVersion} instead
                    </Button>
                  </div>
                )}
                {status === "downloading" && (
                  <div className="mt-2 flex items-center gap-3 text-blue-600 dark:text-blue-400">
                    <progress
                      aria-label="Update download"
                      value={state.percent}
                      max={100}
                      className="h-2 w-full appearance-none overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-current [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-current"
                    />
                    <span className="text-foreground tabular-nums">{state.percent}%</span>
                  </div>
                )}
              </div>
            )}
            <AlertDialogFooter className="mx-0 mb-0 border-0 bg-transparent p-0">
              <AlertDialogCancel variant={status === "idle" && !requestError ? "default" : "outline"}>
                {requestError ? "Close" : (dismissLabels[status] ?? "Close")}
              </AlertDialogCancel>
              {((status !== "disabled" && status !== "idle" && status !== "checking") || requestError) && (
                <Button disabled={busy} onClick={() => void act(status === "downloaded" ? readyVersion : undefined)}>
                  {actionLabels[status]}
                </Button>
              )}
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </UpdateStateContext.Provider>
  );
}

export function CheckForUpdatesMenuItem() {
  const updates = useContext(UpdateStateContext);
  const state = updates?.state;
  const disabled = !state || ["checking", "downloading", "installing"].includes(state.status);

  return (
    <DropdownMenuItem className="gap-2 py-1.5" disabled={disabled} onClick={() => updates?.check()}>
      <RefreshCwIcon aria-hidden="true" />
      Check for updates…
    </DropdownMenuItem>
  );
}

export function UpdateIndicator({ compact = false }: { compact?: boolean }) {
  const updates = useContext(UpdateStateContext);
  const state = updates?.state;
  if (!updates || !state || !["available", "downloading", "downloaded"].includes(state.status)) return null;
  const downloading = state.status === "downloading";
  const ready = state.status === "downloaded";
  let accessibleLabel = "Check for app updates";

  switch (state.status) {
    case "downloading":
      accessibleLabel = `Update download ${state.percent}% complete. View update details.`;
      break;
    case "downloaded":
      accessibleLabel = "Update ready to install. Restart TenderLayer to finish.";
      break;
    case "available":
      accessibleLabel = "Update available. View update details.";
      break;
    default:
      break;
  }

  return (
    <Button
      size={compact ? "icon-xs" : "icon"}
      onClick={updates.show}
      aria-haspopup="dialog"
      aria-expanded={updates.open}
      aria-controls={updates.open ? updates.dialogId : undefined}
      aria-label={accessibleLabel}
      title={accessibleLabel}
      className="border-blue-200 bg-blue-50 text-blue-700 tabular-nums hover:bg-blue-100 aria-expanded:bg-blue-100 focus-visible:border-blue-700 focus-visible:ring-blue-700/30 [app-region:no-drag] [-webkit-app-region:no-drag] [--update-track:var(--color-blue-200)] dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900 dark:aria-expanded:bg-blue-900 dark:focus-visible:border-blue-300 dark:focus-visible:ring-blue-300/30 dark:[--update-track:var(--color-blue-800)]"
    >
      {downloading ? (
        <span className="relative grid size-5 shrink-0 place-items-center">
          <progress
            aria-label="Update download"
            value={state.percent}
            max={100}
            className="absolute inset-0 size-full appearance-none rounded-full border-2 border-transparent bg-origin-border [background-clip:border-area] forced-colors:text-[CanvasText] forced-colors:forced-color-adjust-none forced-colors:[--update-track:Canvas] [&::-webkit-progress-bar]:hidden [&::-webkit-progress-value]:hidden"
            style={{ backgroundImage: `conic-gradient(currentColor ${state.percent}%, var(--update-track) 0)` }}
          />
          <ArrowDownIcon aria-hidden="true" className="size-3" />
        </span>
      ) : ready ? (
        <RotateCwIcon aria-hidden="true" />
      ) : (
        <ArrowDownIcon aria-hidden="true" />
      )}
    </Button>
  );
}
