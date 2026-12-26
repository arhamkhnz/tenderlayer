"use client";

import { useState } from "react";

import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, DownloadIcon, LockIcon } from "@keyline-icons/react";

import { Button, buttonVariants } from "@tenderlayer/ui/components/button";

type PreviewDay = { day: string; bids: { reference: string; time: string }[] };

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

export function SubmissionsPreview({ days }: { days: PreviewDay[] }) {
  const today = days.length - 1;
  const [index, setIndex] = useState(today);
  const { day, bids } = days[index]!;

  return (
    <div className="min-h-64 p-4 @max-xs:px-3">
      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-border pb-3">
        <div aria-live="polite" aria-atomic="true">
          <div className="flex items-center gap-2 text-base font-medium @max-xs:gap-1 @max-xs:text-sm">
            Bid submissions
            <span className="rounded-sm bg-muted px-1.5 text-xs leading-5 text-muted-foreground">{bids.length}</span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{day}</p>
        </div>
        <div className="ml-auto flex items-center gap-1 @max-xs:gap-0">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Previous day"
            disabled={!index}
            onClick={() => setIndex(index - 1)}
          >
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="sm" disabled>
            Today
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Next day"
            disabled={index === today}
            onClick={() => setIndex(index + 1)}
          >
            <ChevronRightIcon aria-hidden="true" />
          </Button>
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

export function ExportPreview({ references }: { references: string[] }) {
  return (
    <div className="p-4 @max-xs:px-2">
      <div className="flex items-center gap-2 font-medium @max-xs:text-xs">
        <span className="rounded-sm bg-emerald-50 px-1.5 py-1 font-mono text-xs text-emerald-800">CSV</span>
        tenderlayer-submissions.csv
      </div>
      <div aria-hidden="true" className="my-3 overflow-hidden rounded-md border border-border text-xs">
        {["Bid reference", ...references].map((reference, index) => (
          <div
            key={reference}
            className="grid grid-cols-[3fr_2fr] divide-x divide-border border-b border-border last:border-0 first:bg-muted first:text-muted-foreground @max-xs:grid-cols-[2fr_1fr]"
          >
            <span className="truncate px-2 py-1.5">{reference}</span>
            <span className="truncate px-2 py-1.5">{index ? "John Doe" : "Employee"}</span>
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className={buttonVariants({ variant: "outline", className: "pointer-events-none w-full @max-[300px]:text-xs" })}
      >
        <DownloadIcon aria-hidden="true" data-icon="inline-start" />
        Export all submissions as CSV
      </div>
    </div>
  );
}
