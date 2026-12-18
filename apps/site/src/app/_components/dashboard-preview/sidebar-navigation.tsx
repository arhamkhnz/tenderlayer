"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@tenderlayer/ui/components/sidebar";

import type { NavGroup, NavItem } from "./sidebar-items";

function SidebarNavigationItem({ item }: { item: NavItem }) {
  const isActive = item.id === "overview";
  const Icon = item.icon;
  const badge = item.badge;
  const label = badge ? `${item.title} (${badge})` : item.title;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton className="gap-1.5 text-xs" isActive={isActive} aria-label={label}>
        <Icon aria-hidden="true" strokeWidth={1.75} />
        <span className="text-sm font-450">{item.title}</span>
      </SidebarMenuButton>
      {badge ? <SidebarMenuBadge className="font-mono">{badge}</SidebarMenuBadge> : null}
    </SidebarMenuItem>
  );
}

export function SidebarNavigation({ items }: { items: readonly NavGroup[] }) {
  return items.map((group) => (
    <SidebarGroup key={group.id} className="py-1">
      <SidebarGroupLabel className="font-mono font-normal uppercase">{group.label}</SidebarGroupLabel>
      <SidebarGroupContent className="text-xs">
        <SidebarMenu className="gap-px">
          {group.items.map((item) => (
            <SidebarNavigationItem key={item.id} item={item} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  ));
}

export function SidebarFooterNavigation({ item }: { item: NavItem }) {
  return (
    <SidebarMenu className="gap-px">
      <SidebarNavigationItem item={item} />
    </SidebarMenu>
  );
}
