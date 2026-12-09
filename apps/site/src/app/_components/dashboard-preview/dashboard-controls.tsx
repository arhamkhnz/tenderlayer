"use client";

import {
  BanknoteIcon,
  CalendarIcon,
  FilterIcon,
  MoreVerticalIcon,
  ReceiptIcon,
  UserPlusIcon,
} from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@tenderlayer/ui/components/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tenderlayer/ui/components/select";

const reportingPeriods = [
  { label: "All time", value: "all-time" },
  { label: "Last 7 days", value: "last-7-days" },
  { label: "Last 30 days", value: "last-30-days" },
  { label: "Last 3 months", value: "last-3-months" },
  { label: "Last 12 months", value: "last-12-months" },
  { label: "This month", value: "this-month" },
  { label: "This year", value: "this-year" },
];

const metrics = [
  { value: "revenue", label: "Revenue" },
  { value: "collections", label: "Collections" },
  { value: "gst", label: "GST paid" },
  { value: "payroll", label: "Payroll" },
];

const years = [
  { value: "2026", label: "FY 2026–27" },
  { value: "2025", label: "FY 2025–26" },
  { value: "2024", label: "FY 2024–25" },
  { value: "last-3-years", label: "Last 3 years" },
  { value: "last-5-years", label: "Last 5 years" },
];

// Keep the controls interactive without changing the preview's sample data.
function keepPreviewValue() {
  return undefined;
}

function PreviewSelect({
  items,
  value,
  label,
  className,
  calendar = false,
}: {
  items: { label: string; value: string }[];
  value: string;
  label: string;
  className: string;
  calendar?: boolean;
}) {
  return (
    <Select items={items} value={value} onValueChange={keepPreviewValue}>
      <SelectTrigger size="sm" className={className} aria-label={label}>
        {calendar && <CalendarIcon aria-hidden="true" />}
        <SelectValue className="font-450" />
      </SelectTrigger>
      <SelectContent className="font-450" alignItemWithTrigger={false} side="bottom" align="end">
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function PeriodFilter({ value }: { value: "last-12-months" | "this-year" }) {
  return (
    <PreviewSelect
      items={reportingPeriods}
      value={value}
      label="Reporting period"
      className="w-42 bg-background"
      calendar
    />
  );
}

export function FinancialFilters() {
  return (
    <>
      <PreviewSelect items={metrics} value="revenue" label="Financial metric" className="w-36 bg-background" />
      <PreviewSelect items={years} value="2026" label="Financial year" className="w-40 bg-background" calendar />
    </>
  );
}

export function DepartmentFilter() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="icon-sm" />} aria-label="Filter contract value">
        <FilterIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52 font-450">
        <DropdownMenuGroup>
          <DropdownMenuRadioGroup value="active" onValueChange={keepPreviewValue}>
            <DropdownMenuRadioItem value="active">Active contracts</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="completed">Completed contracts</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="all">All contracts</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DashboardActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="icon-sm" />} aria-label="More dashboard actions">
        <MoreVerticalIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40 font-450">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <ReceiptIcon />
            New invoice
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UserPlusIcon />
            New employee
          </DropdownMenuItem>
          <DropdownMenuItem>
            <BanknoteIcon />
            New payroll run
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
