"use client";

import type { ReactNode } from "react";

import { SidebarProvider } from "@tenderlayer/ui/components/sidebar";

import { AppHeader } from "./app-header";
import { AppSidebar } from "./app-sidebar";
import { MainHeader } from "./main-header";

export function AppLayout({
  children,
  version,
  avatarColors,
}: {
  children: ReactNode;
  version: string;
  avatarColors: { background: string; foreground: string; outline: string };
}) {
  return (
    <SidebarProvider
      open
      onOpenChange={() => undefined}
      className="relative isolate grid h-full min-h-0 grid-cols-[auto_minmax(0,1fr)] grid-rows-[var(--header-height)_1fr] overflow-hidden [--header-height:46px]"
    >
      <AppHeader />
      <MainHeader />
      <div className="col-start-1 row-start-2 min-h-0">
        <AppSidebar version={version} avatarColors={avatarColors} />
      </div>
      <div
        role="region"
        aria-label="Dashboard overview"
        className="relative col-start-2 row-start-2 flex min-h-0 min-w-0 flex-col overflow-hidden bg-background"
      >
        <div className="min-w-0 p-4">{children}</div>
      </div>
    </SidebarProvider>
  );
}
