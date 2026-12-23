import { useRef, useState } from "react";

import { DownloadIcon } from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";
import { FieldError } from "@tenderlayer/ui/components/field";

import { createBackup, readBackup } from "@/lib/backup";
import { loadSubmissions, mergeSubmissions } from "@/lib/history";
import { saveProfile } from "@/lib/profile";
import { exportSubmissions } from "@/lib/submissions-csv";

type Preview = Awaited<ReturnType<typeof readBackup>>;

export function HistoryTools({ total }: { total?: number }) {
  const setup = total === undefined;
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function run(task: () => Promise<void>, failure: string) {
    setBusy(true);
    setNotice("");
    setError("");
    try {
      await task();
    } catch {
      setError(failure);
    } finally {
      setBusy(false);
    }
  }

  function select(file: File) {
    void run(async () => {
      setPreview(await readBackup(file));
    }, "Choose a valid Tracker JSON backup.");
  }

  function restore(data: Preview) {
    void run(async () => {
      const added = await mergeSubmissions(data.submissions);
      if (setup) await saveProfile(data.profile, null);
      setPreview(null);
      setNotice(`Added ${added}. Skipped ${data.submissions.length - added} duplicates.`);
    }, "Couldn’t finish restoring. You can safely retry without duplicating submissions.");
  }

  return (
    <div className="mt-auto flex flex-col gap-2">
      {error && <FieldError>{error}</FieldError>}
      {notice && <p role="status">{notice}</p>}
      {preview ? (
        <>
          <p className="wrap-anywhere">
            Restore this backup ({preview.submissions.length} submissions)?
            {setup
              ? ` Set up Tracker as ${preview.profile.name} at ${preview.profile.organization}.`
              : " Your current profile will stay the same."}{" "}
            Existing submissions will be kept and duplicates skipped.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" disabled={busy} onClick={() => setPreview(null)}>
              Cancel
            </Button>
            <Button className="flex-1" disabled={busy} onClick={() => restore(preview)}>
              {busy ? "Restoring…" : "Confirm restore"}
            </Button>
          </div>
        </>
      ) : (
        <>
          {!setup && (
            <Button
              variant="outline"
              disabled={!total || busy}
              onClick={() =>
                run(async () => exportSubmissions((await loadSubmissions()).records), "Couldn’t export submissions.")
              }
            >
              <DownloadIcon aria-hidden="true" data-icon="inline-start" />
              Export all submissions as CSV
            </Button>
          )}
          <div className="flex flex-wrap justify-center gap-1">
            {!setup && (
              <Button
                variant="ghost"
                size="sm"
                disabled={busy}
                onClick={() => run(createBackup, "Couldn’t create backup.")}
              >
                Back up
              </Button>
            )}
            <Button variant="ghost" size="sm" disabled={busy} onClick={() => input.current?.click()}>
              Restore from backup
            </Button>
            <input
              hidden
              type="file"
              ref={input}
              accept=".json"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) select(file);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}
