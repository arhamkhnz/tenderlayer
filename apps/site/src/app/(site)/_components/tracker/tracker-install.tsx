import { ArrowUpRight } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

export default function TrackerInstall({ fullWidth = false }: { fullWidth?: boolean }) {
  return (
    <a
      href="https://chromewebstore.google.com/detail/tenderlayer-tracker/gedmklejhhmpkgigmjpckcnnlihlabfg"
      className={cn(
        buttonVariants({ variant: fullWidth ? "outline" : "default" }),
        "rounded-sm font-mono uppercase",
        fullWidth && "w-full border-foreground",
      )}
    >
      {fullWidth ? (
        <ArrowUpRight aria-hidden="true" data-icon="inline-start" />
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 8h9.17M8.54 14 4 6.14M15.46 14l-4.6 7.93" />
        </svg>
      )}
      Add to Chrome
      {!fullWidth && <ArrowUpRight aria-hidden="true" data-icon="inline-end" />}
    </a>
  );
}
