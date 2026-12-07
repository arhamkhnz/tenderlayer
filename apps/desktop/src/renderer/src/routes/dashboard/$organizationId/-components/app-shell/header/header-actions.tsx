import { CircleQuestionIcon, UserIcon } from "@keyline-icons/react";

import { Badge } from "@tenderlayer/ui/components/badge";
import { Button } from "@tenderlayer/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@tenderlayer/ui/components/dropdown-menu";

import { BackupMenuItem } from "@/app/app-backups";
import { CheckForUpdatesMenuItem, UpdateIndicator } from "@/app/app-updates";

import { ThemeToggle } from "./theme-toggle";

export function HeaderActions() {
  return (
    <div className="flex shrink-0 items-center gap-1.5 [app-region:no-drag] [-webkit-app-region:no-drag]">
      <UpdateIndicator />
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Help" title="Help" />}>
          <CircleQuestionIcon aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Help & support</DropdownMenuLabel>
            <DropdownMenuItem disabled>Documentation</DropdownMenuItem>
            <DropdownMenuItem disabled>Contact support</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <ThemeToggle />
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="outline" size="icon" aria-label="User profile" title="User profile" />}
        >
          <UserIcon aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Profile</DropdownMenuLabel>
            <DropdownMenuItem disabled className="gap-2 py-1.5">
              <UserIcon aria-hidden="true" />
              <span>My profile</span>
              <Badge variant="outline" className="ml-auto rounded-md">
                Soon
              </Badge>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Data & backups</DropdownMenuLabel>
            <BackupMenuItem />
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <CheckForUpdatesMenuItem />
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
