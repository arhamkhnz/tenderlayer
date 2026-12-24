import { useEffect, useState } from "react";

import { ChevronLeftIcon, ChevronRightIcon, DownloadIcon, FileCheckIcon, PenIcon } from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";
import { FieldError } from "@tenderlayer/ui/components/field";
import { getAvatarColors } from "@tenderlayer/ui/lib/avatar-colors";
import { getInitials } from "@tenderlayer/ui/lib/utils";

import { loadSubmissions, type Submission, watchSubmissions } from "@/lib/history";
import type { ProfileDetails } from "@/lib/profile";
import { exportSubmissions } from "@/lib/submissions-csv";

type DashboardProps = {
  profile: ProfileDetails;
  onEdit: () => void;
};

const dateLabel = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" });
const timeLabel = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });

function useToday() {
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const timer = window.setTimeout(() => setToday(new Date()), midnight.getTime() - Date.now());
    return () => window.clearTimeout(timer);
  }, [today]);

  return today;
}

function DailyActivity() {
  const today = useToday();
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const day = selectedDay ?? today;
  const [result, setResult] = useState<{ day: Date; records: Submission[]; total: number } | "error" | null>(null);

  const [revision, setRevision] = useState(0);

  useEffect(() => watchSubmissions(() => setRevision((value) => value + 1)), []);

  useEffect(() => {
    let active = true;
    loadSubmissions(day).then(
      (items) => {
        if (active) setResult({ ...items, day });
      },
      () => {
        if (active) setResult("error");
      },
    );
    return () => {
      active = false;
    };
  }, [day, revision]);

  const selectedDate = day.toDateString();
  const isToday = selectedDay === null;

  if (!result || result === "error" || result.day !== day) {
    return (
      <>
        <h1 className="text-base font-medium">Bid submissions</h1>
        {result !== "error" ? (
          <p role="status">Loading submissions…</p>
        ) : (
          <>
            <FieldError>Couldn’t load submissions.</FieldError>
            <Button
              variant="outline"
              onClick={() => {
                setResult(null);
                setRevision((value) => value + 1);
              }}
            >
              Try again
            </Button>
          </>
        )}
      </>
    );
  }

  const submissions = result.records;

  function changeDay(offset: number) {
    const next = new Date(day.getFullYear(), day.getMonth(), day.getDate() + offset);
    setSelectedDay(next.toDateString() === today.toDateString() ? null : next);
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
        <div className="flex flex-col gap-0.5" aria-live="polite" aria-atomic="true">
          <h1 className="flex items-center gap-2 text-base font-medium">
            Bid submissions
            <span className="rounded-sm bg-muted px-1.5 text-xs leading-5 text-muted-foreground tabular-nums">
              {submissions.length}
            </span>
          </h1>
          <p className="text-xs text-muted-foreground">{dateLabel.format(day)}</p>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" aria-label="Previous day" onClick={() => changeDay(-1)}>
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="sm" disabled={isToday} onClick={() => setSelectedDay(null)}>
            Today
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Next day" disabled={isToday} onClick={() => changeDay(1)}>
            <ChevronRightIcon aria-hidden="true" />
          </Button>
        </div>
      </div>
      {submissions.length === 0 ? (
        <div className="flex grow flex-col items-center justify-center gap-2 py-8 text-center">
          <FileCheckIcon aria-hidden="true" className="size-6 text-muted-foreground" />
          <p className="font-medium">{isToday ? "No submissions today" : "No submissions on this day"}</p>
          <p className="max-w-56 text-sm text-muted-foreground">
            Recorded bids appear here with their reference number and time.
          </p>
        </div>
      ) : (
        <SubmissionList key={selectedDate} submissions={submissions} />
      )}
      <ExportButton total={result.total} />
    </>
  );
}

function ExportButton({ total }: { total: number }) {
  const [status, setStatus] = useState<"idle" | "exporting" | "error">("idle");

  async function handleExport() {
    setStatus("exporting");
    try {
      const { records } = await loadSubmissions();
      await exportSubmissions(records);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mt-auto flex flex-col gap-2">
      {status === "error" && <FieldError>Couldn’t export submissions. Please try again.</FieldError>}
      <Button variant="outline" disabled={!total || status === "exporting"} onClick={handleExport}>
        <DownloadIcon aria-hidden="true" data-icon="inline-start" />
        {status === "exporting" ? "Exporting…" : "Export all submissions as CSV"}
      </Button>
    </div>
  );
}

function SubmissionList({ submissions }: { submissions: Submission[] }) {
  const [limit, setLimit] = useState(50);

  return (
    <>
      <ul className="divide-y">
        {submissions.slice(0, limit).map(({ referenceNumber, submittedAt, organization }) => (
          <li
            key={referenceNumber + submittedAt + organization}
            className="flex items-center justify-between gap-3 py-3"
          >
            <span className="wrap-anywhere">{referenceNumber}</span>
            <time dateTime={submittedAt} className="shrink-0 text-xs text-muted-foreground tabular-nums">
              {timeLabel.format(new Date(submittedAt))}
            </time>
          </li>
        ))}
      </ul>
      {limit < submissions.length && (
        <Button variant="ghost" onClick={() => setLimit((value) => value + 50)}>
          Show more
        </Button>
      )}
    </>
  );
}

export function Dashboard({ profile, onEdit }: DashboardProps) {
  const { light, dark } = getAvatarColors(profile.name);

  return (
    <>
      <section className="flex grow flex-col gap-4 p-4">
        <DailyActivity />
      </section>
      <footer className="sticky bottom-0 mt-auto flex shrink-0 items-center gap-3 border-t bg-background px-4 py-3">
        <div
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-sm font-mono text-sm outline -outline-offset-1"
          style={{
            backgroundColor: `light-dark(${light.background}, ${dark.background})`,
            color: `light-dark(${light.foreground}, ${dark.foreground})`,
            outlineColor: `light-dark(${light.outline}, ${dark.outline})`,
          }}
        >
          {getInitials(profile.name)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium" title={profile.name}>
            {profile.name}
          </p>
          <p className="truncate text-xs text-muted-foreground" title={profile.organization}>
            {profile.organization}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-muted-foreground"
          aria-label="Edit profile"
          title="Edit profile"
          onClick={onEdit}
        >
          <PenIcon aria-hidden="true" />
        </Button>
      </footer>
    </>
  );
}
