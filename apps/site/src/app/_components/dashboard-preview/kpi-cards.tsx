import { ArrowRightIcon, BriefcaseIcon, IndianRupeeIcon, ReceiptIcon, UsersIcon } from "@keyline-icons/react";

import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@tenderlayer/ui/components/card";

const metrics = [
  { label: "Active contracts", value: "12", icon: BriefcaseIcon },
  { label: "Contract value", value: "₹18.4L", icon: IndianRupeeIcon },
  { label: "Employees on contract", value: "184", icon: UsersIcon },
  { label: "Outstanding invoices", value: "₹28.2L", icon: ReceiptIcon },
];

export function KpiCards() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {metrics.map(({ label, value, icon: Icon }) => (
        <Card key={label} className="pb-0">
          <CardHeader className="flex gap-2 px-3">
            <div className="grid size-9 shrink-0 place-items-center rounded-md border bg-muted text-muted-foreground shadow-xs">
              <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </div>
            <div className="min-w-0 flex-1">
              <CardDescription className="leading-none">{label}</CardDescription>
              <CardTitle className="text-lg font-medium tracking-tight tabular-nums">{value}</CardTitle>
            </div>
          </CardHeader>
          <CardFooter className="bg-muted p-0">
            <button
              type="button"
              aria-label={`View ${label.toLowerCase()} details`}
              className="flex w-full items-center justify-between px-(--card-spacing) py-2 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              View details
              <ArrowRightIcon aria-hidden="true" className="size-3.5" />
            </button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
