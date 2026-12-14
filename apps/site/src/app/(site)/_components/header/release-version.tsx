import type { ComponentProps } from "react";

import { ArrowUpRight } from "@keyline-icons/react";
import { cn } from "cn";

import { releasesUrl, releaseTag } from "../../_lib/downloads";

export default function ReleaseVersion({ className, onClick }: Pick<ComponentProps<"a">, "className" | "onClick">) {
  return (
    <a
      href={releasesUrl}
      onClick={onClick}
      className={cn(
        "hidden h-8 shrink-0 items-center gap-1 font-mono text-[12px] leading-5 whitespace-nowrap text-muted-foreground hover:text-blue-700 xl:inline-flex",
        className,
      )}
    >
      {releaseTag}
      <ArrowUpRight className="size-3.25" aria-hidden="true" />
    </a>
  );
}
