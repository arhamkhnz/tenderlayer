"use client";

import { SearchIcon } from "@keyline-icons/react";

import { InputGroup, InputGroupAddon, InputGroupInput } from "@tenderlayer/ui/components/input-group";

import { HeaderActions } from "./header-actions";

export function MainHeader() {
  return (
    <div className="sticky top-0 z-40 col-span-2 row-start-1 flex h-(--header-height) shrink-0 items-center border-b border-sidebar-border bg-background pr-4">
      <div aria-hidden="true" className="w-50 shrink-0" />
      <div className="w-48 min-w-0 shrink pl-1.5 sm:w-72">
        <InputGroup className="w-full border-transparent bg-muted/50">
          <InputGroupInput type="search" placeholder="Search…" aria-label="Search application" />
          <InputGroupAddon align="inline-start">
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="h-full min-w-2 flex-1" />
      <HeaderActions />
    </div>
  );
}
