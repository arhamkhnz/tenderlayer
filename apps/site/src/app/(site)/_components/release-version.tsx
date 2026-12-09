import { ArrowUpRight } from "@keyline-icons/react";

import { getLatestRelease } from "../_lib/downloads";

export default async function ReleaseVersion() {
  const release = await getLatestRelease();
  if (!release) return null;

  return (
    <a
      href={release.html_url}
      className="mr-2 hidden h-8 shrink-0 items-center gap-1 font-mono text-[12px] leading-none whitespace-nowrap text-muted-foreground hover:text-(--site-accent) xl:inline-flex"
    >
      {release.tag_name}
      <ArrowUpRight className="size-3.25" aria-hidden="true" />
    </a>
  );
}
