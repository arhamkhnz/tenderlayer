import { FilePlusIcon } from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@tenderlayer/ui/components/card";

import { DashboardActions, DepartmentFilter, FinancialFilters, PeriodFilter } from "./dashboard-controls";
import { bidsPlot, financialPlot } from "./desktop-chart-geometry";
import { KpiCards } from "./kpi-cards";
import { BidsChart, DepartmentChart, DepartmentLegend, RevenueChart } from "./preview-charts";

export default function DashboardPreview() {
  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-none tracking-tighter">Welcome back</h1>
          <p className="text-sm text-muted-foreground">Here&apos;s your business summary as of {formattedDate}.</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <PeriodFilter value="last-12-months" />
          <Button type="button" size="sm">
            <FilePlusIcon data-icon="inline-start" />
            New contract
          </Button>
          <DashboardActions />
        </div>
      </div>

      <KpiCards />

      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-3">
        <Card size="sm" className="card-plain-footer min-w-0 overflow-visible">
          <CardHeader>
            <CardTitle className="leading-none font-normal text-muted-foreground">Bids won over time</CardTitle>
            <CardDescription className="flex flex-wrap items-baseline gap-1.5">
              <span className="text-xl font-medium tracking-tighter text-foreground tabular-nums">₹2.25Cr</span>
              <span>across {bidsPlot.count} bids won</span>
            </CardDescription>
            <CardAction>
              <PeriodFilter value="this-year" />
            </CardAction>
          </CardHeader>
          <CardContent>
            <BidsChart />
          </CardContent>
          <CardFooter>
            <p className="text-[11px] text-muted-foreground">
              * Includes all bids won during the selected period, regardless of whether their contracts are still
              active.
            </p>
          </CardFooter>
        </Card>

        <Card size="sm" className="card-plain-footer min-h-0 min-w-0 overflow-visible">
          <CardHeader>
            <CardTitle className="leading-none font-normal text-muted-foreground">
              Contract value by department
            </CardTitle>
            <CardDescription className="flex flex-wrap items-baseline gap-1.5">
              <span className="text-xl font-medium tracking-tighter text-foreground tabular-nums">₹18.4 lakh</span>
              <span>across 6 departments</span>
            </CardDescription>
            <CardAction>
              <DepartmentFilter />
            </CardAction>
          </CardHeader>
          <CardContent className="flex min-h-0 flex-1 flex-col justify-center">
            <DepartmentChart />
          </CardContent>
          <CardFooter>
            <DepartmentLegend />
          </CardFooter>
        </Card>
      </div>

      <Card size="sm" className="card-plain-footer min-w-0">
        <CardHeader>
          <CardTitle className="leading-none font-normal text-muted-foreground">Financial year overview</CardTitle>
          <CardDescription className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-xl font-medium tracking-tighter text-foreground tabular-nums">
              {financialPlot.summary}
            </span>
            <span>turnover</span>
          </CardDescription>
          <CardAction className="flex flex-wrap items-center gap-2">
            <FinancialFilters />
          </CardAction>
        </CardHeader>
        <CardContent>
          <RevenueChart />
        </CardContent>
      </Card>
    </div>
  );
}
