import { Suspense } from "react";

import { headers } from "next/headers";

import { detectOperatingSystem } from "@/lib/platform";

import { getDesktopRelease } from "../../_lib/downloads";
import HeroDownloads from "../hero/hero-downloads";

export default async function PlatformDownloads({ compact = false }: { compact?: boolean }) {
  const userAgent = (await headers()).get("user-agent") ?? "";

  const initialPlatform = { os: detectOperatingSystem({ userAgent }), architecture: "unknown" } as const;
  const props = { initialPlatform, compact };
  return (
    <Suspense fallback={<HeroDownloads {...props} downloads={[]} />}>
      <PublishedDownloads {...props} />
    </Suspense>
  );
}

async function PublishedDownloads(props: Omit<React.ComponentProps<typeof HeroDownloads>, "downloads">) {
  const release = await getDesktopRelease();
  return <HeroDownloads {...props} downloads={release?.downloads ?? []} />;
}
