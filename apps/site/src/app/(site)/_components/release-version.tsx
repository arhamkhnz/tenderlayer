import { ArrowUpRight } from "@keyline-icons/react";

import { releasesUrl, releaseTag } from "../_lib/downloads";

export default function ReleaseVersion() {
  return (
    <a
      href={releasesUrl}
      className="hidden h-8 shrink-0 items-center gap-1 font-mono text-[12px] leading-5 whitespace-nowrap text-muted-foreground hover:text-(--site-accent) xl:inline-flex"
    >
      {releaseTag}
      <ArrowUpRight className="size-3.25" aria-hidden="true" />
    </a>
  );
}
