import { ArrowLeftIcon, DownloadIcon, UploadIcon } from "@keyline-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button, buttonVariants } from "@tenderlayer/ui/components/button";

import { UpdateIndicator } from "@/app/app-updates";
import { useBackups } from "@/app/backups";

export const Route = createFileRoute("/backups")({
  component: BackupsPage,
});

function BackupsPage() {
  const { canStart, message, create, inspect } = useBackups();

  return (
    <main className="relative min-h-svh bg-background px-6 pt-[max(3.75rem,calc(env(titlebar-area-height,46px)+1rem))] pb-6">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 [app-region:drag] [-webkit-app-region:drag]"
        style={{ height: "env(titlebar-area-height, 46px)" }}
      />
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl leading-none tracking-tighter">Backup & restore</h1>
          <div className="flex flex-wrap items-center gap-2">
            <UpdateIndicator />
            <Link to="/dashboard" aria-label="Back to dashboard" className={buttonVariants({ variant: "outline" })}>
              <ArrowLeftIcon aria-hidden="true" data-icon="inline-start" />
              Back
            </Link>
          </div>
        </header>
        <ul className="@container/backup-actions divide-y rounded-lg border">
          <li className="flex flex-col items-start gap-3 p-4 @min-sm/backup-actions:flex-row @min-sm/backup-actions:items-center">
            <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
              <h2 className="font-medium">Export backup</h2>
              <p id="backup-export-description" className="text-pretty text-muted-foreground">
                Save every organization and its records in one file.
              </p>
            </div>
            <Button
              className="min-w-28 shrink-0"
              aria-label="Export backup"
              aria-describedby="backup-export-description"
              disabled={!canStart}
              onClick={create}
            >
              <DownloadIcon aria-hidden="true" data-icon="inline-start" />
              Export
            </Button>
          </li>
          <li className="flex flex-col items-start gap-3 p-4 @min-sm/backup-actions:flex-row @min-sm/backup-actions:items-center">
            <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
              <h2 className="font-medium">Restore backup</h2>
              <p id="backup-restore-description" className="text-pretty text-muted-foreground">
                Choose a backup to review before replacing your data.
              </p>
            </div>
            <Button
              variant="outline"
              className="min-w-28 shrink-0"
              aria-label="Choose file to restore a backup"
              aria-describedby="backup-restore-description"
              disabled={!canStart}
              onClick={inspect}
            >
              <UploadIcon aria-hidden="true" data-icon="inline-start" />
              Choose file
            </Button>
          </li>
        </ul>
        {message && (
          <p role="alert" className="text-sm text-destructive">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
