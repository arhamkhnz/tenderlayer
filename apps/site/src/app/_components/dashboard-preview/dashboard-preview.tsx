import type { ReactNode } from "react";

import { CalendarIcon, FilePlusIcon, FilterIcon, MoreVerticalIcon } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

import { buildTime } from "@/lib/build-date";

import { bidsPlot, financialPlot } from "./desktop-chart-geometry";
import { KpiCards } from "./kpi-cards";
import { BidsChart, DepartmentChart, DepartmentLegend, RevenueChart } from "./preview-charts";

function FilterLabel({ children, calendar = false }: { children: string; calendar?: boolean }) {
  return (
    <span className="flex h-7 w-full items-center gap-1.5 rounded-md border border-input pr-2 pl-2.5 text-sm font-450 hover:bg-muted">
      {calendar && <CalendarIcon aria-hidden="true" className="size-4" />}
      {children}
      <svg aria-hidden="true" viewBox="0 0 16 16" className="ml-auto size-4 text-muted-foreground">
        <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function ChartHeader({
  title,
  value,
  detail,
  children,
}: {
  title: string;
  value: string;
  detail: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between">
      <div className="text-muted-foreground">
        <h2 className="mb-1 leading-none">{title}</h2>
        <p className="flex items-baseline gap-1.5">
          <span className="text-xl font-medium tracking-tighter text-foreground tabular-nums">{value}</span>
          {detail}
        </p>
      </div>
      {children}
    </div>
  );
}

export default function DashboardPreview() {
  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(buildTime);

  return (
    <div className="flex min-w-0 flex-col gap-6 p-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="mb-1 text-3xl leading-none tracking-tighter">Welcome back</p>
          <p className="text-sm text-muted-foreground">Here&apos;s your business summary as of {formattedDate}.</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <div className="w-42">
            <FilterLabel calendar>Last 12 months</FilterLabel>
          </div>
          <span className={buttonVariants({ size: "sm" })}>
            <FilePlusIcon aria-hidden="true" data-icon="inline-start" />
            New contract
          </span>
          <span className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }))}>
            <MoreVerticalIcon aria-hidden="true" />
          </span>
        </div>
      </div>

      <KpiCards />

      <div className="grid grid-cols-[2fr_1fr] gap-3">
        <section className="flex min-w-0 flex-col gap-3 rounded-xl bg-card p-3 text-sm text-card-foreground ring-1 ring-foreground/10">
          <ChartHeader title="Bids won over time" value="₹2.25Cr" detail={`across ${bidsPlot.count} bids won`}>
            <div className="w-42">
              <FilterLabel calendar>This year</FilterLabel>
            </div>
          </ChartHeader>
          <BidsChart />
          <p className="pt-3 text-[11px] text-muted-foreground">
            * Includes all bids won during the selected period, regardless of whether their contracts are still active.
          </p>
        </section>

        <section className="flex min-w-0 flex-col gap-3 rounded-xl bg-card p-3 text-sm text-card-foreground ring-1 ring-foreground/10">
          <ChartHeader title="Contract value by department" value="₹18.4 lakh" detail="across 6 departments">
            <span className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }))}>
              <FilterIcon aria-hidden="true" />
            </span>
          </ChartHeader>
          <div className="my-auto">
            <DepartmentChart />
          </div>
          <div className="pt-3">
            <DepartmentLegend />
          </div>
        </section>
      </div>

      <section className="flex min-w-0 flex-col gap-3 rounded-xl bg-card p-3 text-sm text-card-foreground ring-1 ring-foreground/10">
        <ChartHeader title="Financial year overview" value={financialPlot.summary} detail="turnover">
          <div className="grid grid-cols-[9rem_10rem] gap-2">
            <FilterLabel>Revenue</FilterLabel>
            <FilterLabel calendar>FY 2026–27</FilterLabel>
          </div>
        </ChartHeader>
        <RevenueChart />
      </section>
    </div>
  );
}
