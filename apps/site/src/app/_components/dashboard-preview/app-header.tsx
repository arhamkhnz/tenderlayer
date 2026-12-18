import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CircleQuestionIcon,
  MoonIcon,
  PanelLeftIcon,
  SearchIcon,
  UserIcon,
} from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

export function AppHeader() {
  return (
    <header className="col-span-2 flex items-center gap-1.5 border-b border-sidebar-border bg-background px-4">
      <div className="flex h-[46px] items-center gap-1.5 self-start">
        <div className="mr-2.5 flex gap-2.25 *:size-3.5 *:rounded-full *:shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)] *:transition-[background-color,scale] *:duration-150 *:active:scale-[0.92] motion-reduce:*:transition-none">
          <span className="bg-[#ff5f57] hover:bg-[#e0443e]" />
          <span className="bg-[#febc2e] hover:bg-[#dea123]" />
          <span className="bg-[#28c840] hover:bg-[#1aab29]" />
        </div>
        <span className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
          <PanelLeftIcon />
        </span>
        <span className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
          <ArrowLeftIcon />
        </span>
        <span className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
          <ArrowRightIcon />
        </span>
      </div>
      <div className="flex h-8 w-70.5 items-center gap-1.5 rounded-lg border border-transparent bg-muted/50 px-2 text-sm text-muted-foreground">
        <SearchIcon className="size-4" />
        Search…
      </div>
      <div className="ml-auto flex gap-1.5">
        <span className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
          <CircleQuestionIcon />
        </span>
        <span className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
          <MoonIcon />
        </span>
        <span className={cn(buttonVariants({ variant: "outline", size: "icon" }))}>
          <UserIcon />
        </span>
      </div>
    </header>
  );
}
