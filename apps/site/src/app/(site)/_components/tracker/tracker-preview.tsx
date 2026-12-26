import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, DownloadIcon, LockIcon } from "@keyline-icons/react";

import { Button, buttonVariants } from "@tenderlayer/ui/components/button";

import { buildTime } from "@/lib/build-date";

const day = buildTime.toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const bids = [
  ["0000009", "4:32 PM"],
  ["0000008", "2:15 PM"],
  ["0000007", "11:48 AM"],
].map(([id, time]) => ({ reference: `GEM/${buildTime.getUTCFullYear()}/B/${id}`, time }));

export function ProfilePreview() {
  return (
    <div aria-hidden="true">
      <div className="space-y-4 p-4">
        {["Your name", "Organization name"].map((label, index) => (
          <div key={label} className="font-medium">
            {label}
            <div className="mt-1.5 rounded-md border border-input bg-background px-2.5 py-1.5 font-normal">
              {index === 0 ? "John Doe" : "Acme Corp"}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-4 py-3">
        <div className={buttonVariants({ size: "lg", className: "w-full" })}>
          Start tracking <ArrowRightIcon data-icon="inline-end" />
        </div>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <LockIcon className="size-3.5 shrink-0" /> Saved only in this browser profile.
        </p>
      </div>
    </div>
  );
}

export function SubmissionsPreview() {
  return (
    <div className="min-h-64 p-4 @max-xs:px-3">
      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-border pb-3">
        <div>
          <div className="flex items-center gap-2 text-base font-medium @max-xs:gap-1 @max-xs:text-sm">
            Bid submissions
            <span className="rounded-sm bg-muted px-1.5 text-xs leading-5 text-muted-foreground">{bids.length}</span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{day}</p>
        </div>
        <div aria-hidden="true" className="ml-auto flex items-center gap-1 @max-xs:gap-0">
          <span className={buttonVariants({ variant: "ghost", size: "icon-sm" })}>
            <ChevronLeftIcon />
          </span>
          <span
            className={buttonVariants({ variant: "ghost", size: "sm", className: "pointer-events-none opacity-50" })}
          >
            Today
          </span>
          <span className={buttonVariants({ variant: "ghost", size: "icon-sm", className: "opacity-50" })}>
            <ChevronRightIcon />
          </span>
        </div>
      </div>
      <ul className="mt-2 divide-y divide-border">
        {bids.map(({ reference, time }) => (
          <li key={reference} className="flex items-center justify-between gap-2 py-2.5">
            <span className="wrap-anywhere">{reference}</span>
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExportPreview() {
  const references = bids.map(({ reference }) => reference);

  return (
    <div className="flex min-h-64 flex-col gap-3 p-4 @max-xs:px-2">
      <div className="flex items-center gap-2 font-medium @max-xs:text-xs">
        <span className="rounded-sm bg-emerald-50 px-1.5 py-1 font-mono text-xs text-emerald-800">CSV</span>
        tenderlayer-submissions.csv
      </div>
      <div
        aria-hidden="true"
        className="grid flex-1 auto-rows-fr overflow-hidden rounded-md border border-border text-sm @max-[280px]:text-xs"
      >
        {["Bid reference", ...references].map((reference, index) => (
          <div
            key={reference}
            className="grid grid-cols-[3fr_2fr] divide-x divide-border border-b border-border last:border-0 first:bg-muted first:text-muted-foreground @max-xs:grid-cols-[2fr_1fr]"
          >
            <span className="grid items-center px-2">{reference}</span>
            <span className="grid items-center px-2">{index ? "John Doe" : "Employee"}</span>
          </div>
        ))}
      </div>
      <div inert>
        <Button variant="outline" className="w-full @max-[300px]:text-xs">
          <DownloadIcon aria-hidden="true" data-icon="inline-start" />
          Export all submissions as CSV
        </Button>
      </div>
    </div>
  );
}
