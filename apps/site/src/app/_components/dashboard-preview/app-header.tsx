"use client";

import { ArrowLeftIcon, ArrowRightIcon, PanelLeftIcon } from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";

import { WindowControls } from "./window-controls";

export function AppHeader() {
  return (
    <header className="absolute top-0 left-0 z-50 flex h-(--header-height) w-fit items-center">
      <WindowControls />
      <div className="flex shrink-0 items-center justify-between gap-1.5 pl-23">
        <Button variant="ghost" size="icon" aria-label="Sidebar">
          <PanelLeftIcon />
        </Button>
        <div className="hidden items-center gap-1.5 sm:flex">
          <Button variant="ghost" size="icon" aria-label="Go back">
            <ArrowLeftIcon />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Go forward">
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
    </header>
  );
}
