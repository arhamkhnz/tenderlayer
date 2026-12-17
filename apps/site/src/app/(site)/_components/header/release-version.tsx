import { Suspense } from "react";

import { ArrowUpRight } from "@keyline-icons/react";
import { cn } from "cn";

import { getDesktopRelease } from "../../_lib/downloads";

export default function ReleaseVersion({ className }: { className?: string }) {
  return (
    <Suspense fallback={null}>
      <PublishedVersion className={className} />
    </Suspense>
  );
}

async function PublishedVersion({ className }: { className?: string }) {
  const release = await getDesktopRelease();
  if (!release) return null;
  return (
    <a
      href={release.url}
      className={cn(
        "hidden h-8 shrink-0 items-center gap-1 font-mono text-[12px] leading-5 whitespace-nowrap text-muted-foreground hover:text-blue-700 xl:inline-flex",
        className,
      )}
    >
      {release.tag}
      <ArrowUpRight className="size-3.25" aria-hidden="true" />
    </a>
  );
}
