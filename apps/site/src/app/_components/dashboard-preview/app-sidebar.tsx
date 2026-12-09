"use client";

import { BuildingsIcon, ChevronsUpDownIcon, PlusIcon } from "@keyline-icons/react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@tenderlayer/ui/components/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@tenderlayer/ui/components/sidebar";

import { sidebarItems, settingsItem } from "./sidebar-items";
import { SidebarFooterNavigation, SidebarNavigation } from "./sidebar-navigation";

export function AppSidebar({
  version,
  avatarColors,
}: {
  version: string;
  avatarColors: { background: string; foreground: string; outline: string };
}) {
  const name = "Acme Inc";
  const avatar = (
    <div
      aria-hidden="true"
      className="grid size-4.5 shrink-0 place-items-center rounded-sm font-mono text-xs font-normal"
      style={{
        backgroundColor: avatarColors.background,
        color: avatarColors.foreground,
        boxShadow: `inset 0 0 0 1px ${avatarColors.outline}`,
      }}
    >
      A
    </div>
  );

  return (
    <Sidebar collapsible="none" className="border-r border-sidebar-border">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    aria-label={`Switch organization: ${name}`}
                    className="gap-0 px-0 text-foreground hover:text-foreground active:text-foreground data-open:hover:text-foreground"
                  />
                }
              >
                <div className="grid size-8 shrink-0 place-items-center">{avatar}</div>
                <span className="min-w-0 flex-1 truncate text-sm font-450 tracking-tight">{name}</span>
                <div className="grid size-8 shrink-0 place-items-center">
                  <ChevronsUpDownIcon aria-hidden="true" className="translate-x-0.5" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="bottom" align="start" className="min-w-0">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Organizations</DropdownMenuLabel>
                  <DropdownMenuRadioGroup value="acme">
                    <DropdownMenuRadioItem value="acme">
                      {avatar}
                      <span className="truncate">{name}</span>
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <PlusIcon aria-hidden="true" />
                    New organization
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <BuildingsIcon aria-hidden="true" />
                    Manage organizations
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarNavigation items={sidebarItems} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator className="mx-0" />
        <SidebarFooterNavigation item={{ ...settingsItem, badge: `v${version}` }} />
      </SidebarFooter>
    </Sidebar>
  );
}
