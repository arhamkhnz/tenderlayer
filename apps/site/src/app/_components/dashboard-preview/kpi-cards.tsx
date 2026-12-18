import { ArrowRightIcon, BriefcaseIcon, IndianRupeeIcon, ReceiptIcon, UsersIcon } from "@keyline-icons/react";

const metrics = [
  { label: "Active contracts", value: "12", icon: BriefcaseIcon },
  { label: "Contract value", value: "₹18.4L", icon: IndianRupeeIcon },
  { label: "Employees on contract", value: "184", icon: UsersIcon },
  { label: "Outstanding invoices", value: "₹28.2L", icon: ReceiptIcon },
];

export function KpiCards() {
  return (
    <div className="grid grid-cols-4 gap-3 text-sm text-muted-foreground">
      {metrics.map(({ label, value, icon: Icon }) => (
        <section key={label} className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
          <div className="flex gap-2 px-3 py-4">
            <div className="grid size-9 place-items-center rounded-md border bg-muted shadow-xs">
              <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="leading-none">{label}</h2>
              <p className="text-lg font-medium tracking-tight text-card-foreground tabular-nums">{value}</p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t bg-muted px-4 py-2 hover:text-foreground">
            View details
            <ArrowRightIcon aria-hidden="true" className="size-3.5" />
          </div>
        </section>
      ))}
    </div>
  );
}
