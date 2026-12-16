import { headers } from "next/headers";

import { detectOperatingSystem } from "@/lib/platform";

import { getDownloads } from "../../_lib/downloads";
import HeroDownloads from "../hero/hero-downloads";

export default async function PlatformDownloads({ compact = false }: { compact?: boolean }) {
  const userAgent = (await headers()).get("user-agent") ?? "";

  return (
    <HeroDownloads
      downloads={getDownloads()}
      initialPlatform={{ os: detectOperatingSystem({ userAgent }), architecture: "unknown" }}
      compact={compact}
    />
  );
}
