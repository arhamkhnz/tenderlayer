import { headers } from "next/headers";

import { detectOperatingSystem } from "@/lib/platform";

import { desktop } from "../../_lib/downloads";
import HeroDownloads from "../hero/hero-downloads";

export default async function PlatformDownloads({ compact = false }: { compact?: boolean }) {
  const userAgent = (await headers()).get("user-agent") ?? "";

  const initialPlatform = { os: detectOperatingSystem({ userAgent }), architecture: "unknown" } as const;
  return <HeroDownloads initialPlatform={initialPlatform} compact={compact} downloads={desktop.downloads} />;
}
