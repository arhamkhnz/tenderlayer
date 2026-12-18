import {
  BanknoteIcon,
  BotIcon,
  BriefcaseIcon,
  BuildingsIcon,
  ChevronsUpDownIcon,
  FileIcon,
  ReceiptIcon,
  SettingsIcon,
  ShoppingBagIcon,
  UsersIcon,
} from "@keyline-icons/react";
import { cn } from "cn";

import { getAvatarColors } from "@tenderlayer/ui/lib/avatar-colors";

import { release } from "@/release-data.json";

const groups = [
  {
    label: "Workspace",
    items: [
      ["Overview", BuildingsIcon],
      ["Departments", BriefcaseIcon],
      ["Contracts", FileIcon],
      ["Employees", UsersIcon],
    ],
  },
  {
    label: "Finance",
    items: [
      ["Payroll", BanknoteIcon],
      ["Invoices", ReceiptIcon],
      ["Purchases", ShoppingBagIcon],
    ],
  },
  { label: "Automation", items: [["Agent", BotIcon]] },
] as const;

export function AppSidebar() {
  const name = "Acme Inc";
  const avatar = getAvatarColors(name).light;

  return (
    <aside className="flex flex-col border-r border-sidebar-border bg-sidebar p-2 text-sm font-450 text-sidebar-foreground">
      <div className="mb-2 flex h-8 items-center gap-1.75 rounded-md pr-1.5 pl-1.75 text-foreground hover:bg-sidebar-accent">
        <span
          aria-hidden="true"
          className="grid size-4.5 place-items-center rounded-sm font-mono text-xs font-normal"
          style={{
            backgroundColor: avatar.background,
            color: avatar.foreground,
            boxShadow: `inset 0 0 0 1px ${avatar.outline}`,
          }}
        >
          A
        </span>
        <span className="tracking-tight">{name}</span>
        <ChevronsUpDownIcon aria-hidden="true" className="ml-auto size-4" />
      </div>
      {groups.map(({ label, items }) => (
        <section key={label} className="py-1">
          <h2 className="flex h-8 items-center px-2 font-mono text-xs font-normal text-sidebar-foreground/70 uppercase">
            {label}
          </h2>
          <ul className="grid gap-px">
            {items.map(([title, Icon]) => (
              <li
                key={title}
                className={cn(
                  "flex h-8 items-center gap-1.5 rounded-md px-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  title === "Overview" && "bg-sidebar-accent text-sidebar-accent-foreground",
                )}
              >
                <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
                {title}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <hr className="mt-auto mb-2 border-sidebar-border" />
      <div className="flex h-8 items-center gap-1.5 rounded-md px-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
        <SettingsIcon aria-hidden="true" className="size-4" strokeWidth={1.75} />
        Settings
        <span className="ml-auto font-mono text-xs font-medium">{release.tag}</span>
      </div>
    </aside>
  );
}
