import {
  ArrowLeftIcon,
  CalendarIcon,
  CopyIcon,
  DownloadIcon,
  HashIcon,
  IndianRupeeIcon,
  PenLineIcon,
  ReceiptIcon,
  TagIcon,
  UserIcon,
} from "@keyline-icons/react";
import { cn } from "cn";

import { Badge } from "@tenderlayer/ui/components/badge";
import { buttonVariants } from "@tenderlayer/ui/components/button";
import { getAvatarColors } from "@tenderlayer/ui/lib/avatar-colors";
import { getInitials } from "@tenderlayer/ui/lib/utils";

import { buildTime } from "@/lib/build-date";

// Read-only excerpts of the desktop contract, payroll and invoice screens.
const contractFields = [
  ["Department", "Indian Railways"],
  ["GeM reference", "GEM/2026/B/4412081"],
  ["Work location", "Delhi"],
  ["Contract value", "₹48,60,000"],
  ["Work order received", "12 Dec 2025"],
  ["Start date", "19 Dec 2025"],
  ["Scheduled end date", "18 Dec 2026"],
];

export function ContractPreview() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 p-4">
        <div className="flex min-w-0 flex-wrap items-end gap-x-3 gap-y-2">
          <div className="text-3xl leading-tight tracking-tighter">Railway signaling maintenance</div>
          <Badge variant="secondary" className="mb-0.5 rounded-md bg-emerald-100 px-1.5 font-450 text-emerald-800">
            Active
          </Badge>
        </div>
        <div className="hidden items-center gap-2 @min-[43rem]:flex">
          <span className={cn(buttonVariants({ size: "sm" }))}>
            <PenLineIcon data-icon="inline-start" />
            Edit contract
          </span>
          <span className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            <ArrowLeftIcon data-icon="inline-start" />
            Back
          </span>
        </div>
      </div>
      <div className="overflow-hidden border-b border-border/60 ps-0.75 pe-4 pb-0.5">
        <div className="flex h-10 w-fit items-center gap-1 py-0.75 text-sm font-medium whitespace-nowrap text-foreground/60 *:h-[calc(100%-1px)] *:flex-1 *:items-center *:justify-center *:border *:border-transparent *:px-3">
          <span className="relative inline-flex text-foreground after:absolute after:inset-x-0 after:-bottom-1.25 after:h-0.5 after:bg-foreground">
            Overview
          </span>
          <span className="inline-flex">Employees</span>
          <span className="hidden @xs:inline-flex">Invoices</span>
          <span className="hidden @md:inline-flex">Purchases</span>
          <span className="hidden @lg:inline-flex">Payroll</span>
        </div>
      </div>
      <dl className="max-w-2xl px-4 pt-1 pb-4">
        {contractFields.map(([label, value]) => (
          <div
            key={label}
            className="grid items-baseline gap-x-5 gap-y-0.5 py-1.5 @min-[26rem]:grid-cols-[10rem_minmax(0,1fr)]"
          >
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="flex min-w-0 flex-wrap items-baseline gap-x-2">
              {label === "GeM reference" ? (
                <span className="inline-flex items-center gap-1">
                  <code className="font-mono">{value}</code>
                  <span className={cn(buttonVariants({ variant: "ghost", size: "icon-xs" }), "text-muted-foreground")}>
                    <CopyIcon />
                  </span>
                </span>
              ) : (
                value
              )}
              {label === "Contract value" && <span className="text-xs text-muted-foreground">Tax included</span>}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

type FinanceStatusValue = "Ready" | "Review" | "Draft" | "Overdue" | "Sent" | "Paid";

function FinanceStatus({ status }: { status: FinanceStatusValue }) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "rounded-md px-1.5 font-450",
        (status === "Ready" || status === "Sent") && "bg-blue-100 text-blue-800",
        status === "Review" && "bg-amber-100 text-amber-800",
        status === "Draft" && "bg-slate-100 text-slate-700",
        status === "Overdue" && "bg-red-100 text-red-800",
        status === "Paid" && "bg-emerald-100 text-emerald-800",
      )}
    >
      {status}
    </Badge>
  );
}

const payroll = [
  {
    employee: "Maya Chen",
    gross: 48000,
    deductions: 4200,
    status: "Ready",
  },
  {
    employee: "Luca Rossi",
    gross: 36000,
    deductions: 3100,
    status: "Ready",
  },
  {
    employee: "Nora Williams",
    gross: 42000,
    deductions: 3600,
    status: "Review",
  },
  {
    employee: "Sana Khan",
    gross: 39000,
    deductions: 3300,
    status: "Ready",
  },
] as const;

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const totalGross = payroll.reduce((sum, row) => sum + row.gross, 0);
const totalDeductions = payroll.reduce((sum, row) => sum + row.deductions, 0);

function EmployeeAvatar({ name }: { name: string }) {
  const { background, foreground, outline } = getAvatarColors(name).light;

  return (
    <span
      aria-hidden="true"
      className="hidden size-4.5 place-items-center rounded-sm font-mono text-xs @xs:grid"
      style={{ backgroundColor: background, color: foreground, boxShadow: `inset 0 0 0 1px ${outline}` }}
    >
      {getInitials(name, 1)}
    </span>
  );
}

export function PayrollPreview() {
  // Day zero of the build month is the last day of the previous month.
  const payrollEnd = new Date(Date.UTC(buildTime.getUTCFullYear(), buildTime.getUTCMonth(), 0));
  const period = payrollEnd.toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-end justify-between gap-4 p-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl leading-none tracking-tighter">Payroll</span>
            <span className="font-mono text-xl leading-none text-muted-foreground">{period}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Pay date {payrollEnd.getUTCDate()} {period}
          </p>
        </div>
        <span className={cn(buttonVariants({ size: "sm" }), "hidden @lg:inline-flex")}>
          <DownloadIcon data-icon="inline-start" />
          Export register
        </span>
      </div>
      <div className="relative w-full overflow-x-auto">
        <table className="w-full caption-bottom text-sm border-y border-border/60 [&_tr]:border-border/60">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50 *:h-10 *:border-r *:border-border/50 *:font-normal *:text-muted-foreground *:last:border-r-0 @2xl:*:px-4.5">
              <th className="px-2 text-left align-middle whitespace-nowrap">
                <span className="grid items-center gap-x-2.5 @xs:grid-cols-[1.125rem_1fr]">
                  <UserIcon className="hidden size-3.5 justify-self-center @xs:block" />
                  Employee
                </span>
              </th>
              <th className="px-2 align-middle whitespace-nowrap hidden text-right @lg:table-cell">Gross</th>
              <th className="px-2 align-middle whitespace-nowrap hidden text-right @lg:table-cell">Deductions</th>
              <th className="px-2 text-left align-middle whitespace-nowrap">
                <span className="flex items-center justify-end gap-2">
                  <IndianRupeeIcon className="size-3.5" />
                  Net pay
                </span>
              </th>
              <th className="px-2 text-left align-middle whitespace-nowrap hidden @sm:table-cell">
                <span className="flex items-center gap-2">
                  <TagIcon className="size-3.5" />
                  Status
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {payroll.map(({ employee, gross, deductions, status }) => (
              <tr
                key={employee}
                className="border-b transition-colors hover:bg-muted/50 *:h-14 *:border-r *:border-border/50 *:tabular-nums *:last:border-r-0 @lg:*:h-11 @2xl:*:px-4.5"
              >
                <td className="p-2 align-middle whitespace-nowrap">
                  <div className="grid items-center gap-x-2.5 @xs:grid-cols-[1.125rem_1fr]">
                    <EmployeeAvatar name={employee} />
                    <span className="font-450 whitespace-normal">{employee}</span>
                    <div className="mt-0.5 text-xs whitespace-normal text-muted-foreground @xs:col-start-2 @lg:hidden">
                      {rupees.format(gross)} − {rupees.format(deductions)}
                    </div>
                  </div>
                </td>
                <td className="p-2 align-middle whitespace-nowrap hidden text-right @lg:table-cell">
                  {rupees.format(gross)}
                </td>
                <td className="p-2 align-middle whitespace-nowrap hidden text-right @lg:table-cell">
                  {rupees.format(deductions)}
                </td>
                <td className="p-2 align-middle whitespace-nowrap text-right">
                  <div className="font-medium">{rupees.format(gross - deductions)}</div>
                  <span className="mt-1 block @sm:hidden">
                    <FinanceStatus status={status} />
                  </span>
                </td>
                <td className="p-2 align-middle whitespace-nowrap hidden @sm:table-cell">
                  <FinanceStatus status={status} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t bg-muted/50 font-medium [&>tr]:last:border-b-0">
            <tr className="border-b transition-colors hover:bg-muted/50 *:h-11 *:tabular-nums @2xl:*:px-4.5">
              <td className="p-2 align-middle whitespace-nowrap">
                <div className="flex items-baseline gap-2">
                  Total <span className="font-mono text-muted-foreground">[{payroll.length}]</span>
                </div>
              </td>
              <td className="p-2 align-middle whitespace-nowrap hidden text-right @lg:table-cell">
                {rupees.format(totalGross)}
              </td>
              <td className="p-2 align-middle whitespace-nowrap hidden text-right @lg:table-cell">
                {rupees.format(totalDeductions)}
              </td>
              <td className="p-2 align-middle whitespace-nowrap text-right">
                {rupees.format(totalGross - totalDeductions)}
              </td>
              <td className="p-2 align-middle whitespace-nowrap hidden @sm:table-cell" />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

const invoices = [
  { invoice: "INV-2026-042", due: "10 Sep 2026", amount: "₹4,05,000", status: "Draft" },
  { invoice: "INV-2026-041", due: "20 Aug 2026", amount: "₹2,60,000", status: "Overdue" },
  { invoice: "INV-2026-040", due: "17 Aug 2026", amount: "₹1,56,250", status: "Sent" },
  { invoice: "INV-2026-039", due: "10 Aug 2026", amount: "₹4,05,000", status: "Paid" },
  { invoice: "INV-2026-038", due: "20 Jul 2026", amount: "₹2,60,000", status: "Paid" },
] as const;

export function InvoicePreview() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-end justify-between gap-4 p-4">
        <div className="flex flex-col gap-1">
          <div className="text-3xl leading-none tracking-tighter">
            Invoices <span className="font-mono text-xl leading-none text-muted-foreground">[{invoices.length}]</span>
          </div>
          <p className="text-sm text-muted-foreground">Prepare and track invoices raised against awarded contracts.</p>
        </div>
        <span className={cn(buttonVariants({ size: "sm" }), "hidden @lg:inline-flex")}>
          <ReceiptIcon data-icon="inline-start" />
          New invoice
        </span>
      </div>
      <div className="relative w-full overflow-x-auto">
        <table className="w-full caption-bottom text-sm border-y border-border/60 [&_tr]:border-border/60">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50 *:h-10 *:border-r *:border-border/50 *:font-normal *:text-muted-foreground *:last:border-r-0 @lg:*:px-4.5">
              <th className="px-2 text-left align-middle whitespace-nowrap">
                <span className="flex items-center gap-2">
                  <HashIcon className="size-3.5" />
                  Invoice
                </span>
              </th>
              <th className="px-2 text-left align-middle whitespace-nowrap hidden @lg:table-cell">
                <span className="flex items-center gap-2">
                  <CalendarIcon className="size-3.5" />
                  Due
                </span>
              </th>
              <th className="px-2 text-left align-middle whitespace-nowrap hidden @xs:table-cell">
                <span className="flex items-center justify-end gap-2">
                  <IndianRupeeIcon className="size-3.5" />
                  Amount
                </span>
              </th>
              <th className="px-2 text-left align-middle whitespace-nowrap">
                <span className="flex items-center gap-2">
                  <TagIcon className="size-3.5" />
                  Status
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {invoices.map(({ invoice, due, amount, status }) => (
              <tr
                key={invoice}
                className="border-b transition-colors hover:bg-muted/50 *:h-12 *:border-r *:border-border/50 *:last:border-r-0 @lg:*:px-4.5"
              >
                <td className="p-2 align-middle whitespace-nowrap">
                  <span className="font-mono">{invoice}</span>
                  <span className="block text-xs text-muted-foreground @lg:hidden">Due {due}</span>
                  <span className="block text-xs tabular-nums @xs:hidden">{amount}</span>
                </td>
                <td className="p-2 align-middle whitespace-nowrap hidden text-muted-foreground tabular-nums @lg:table-cell">
                  {due}
                </td>
                <td className="p-2 align-middle whitespace-nowrap hidden text-right tabular-nums @xs:table-cell">
                  {amount}
                </td>
                <td className="p-2 align-middle whitespace-nowrap">
                  <FinanceStatus status={status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
