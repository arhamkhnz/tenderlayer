import type { ComponentType } from "react";

import {
  BanknoteIcon,
  BotIcon,
  BriefcaseIcon,
  BuildingsIcon,
  FileIcon,
  ReceiptIcon,
  SettingsIcon,
  ShoppingBagIcon,
  UsersIcon,
  type IconProps,
} from "@keyline-icons/react";

export interface NavItem {
  id: string;
  title: string;
  icon: ComponentType<IconProps>;
  badge?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  items: readonly NavItem[];
}

// Duplicate the desktop navigation without its router or Electron imports.
export const sidebarItems: readonly NavGroup[] = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      { id: "overview", title: "Overview", icon: BuildingsIcon },
      { id: "departments", title: "Departments", icon: BriefcaseIcon },
      { id: "contracts", title: "Contracts", icon: FileIcon },
      { id: "employees", title: "Employees", icon: UsersIcon },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    items: [
      { id: "payroll", title: "Payroll", icon: BanknoteIcon },
      { id: "invoices", title: "Invoices", icon: ReceiptIcon },
      { id: "purchases", title: "Purchases", icon: ShoppingBagIcon },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    items: [{ id: "agent", title: "Agent", icon: BotIcon }],
  },
];

export const settingsItem: NavItem = {
  id: "organization",
  title: "Settings",
  icon: SettingsIcon,
};
