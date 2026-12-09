import { ArrowDownIcon, ArrowUpRightIcon } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

import type { Download } from "../_lib/downloads";

const platforms = [
  { id: "macos", name: "macOS", icon: "/logo/apple.svg" },
  { id: "windows", name: "Windows", icon: "/logo/windows.svg" },
] as const;

export default function PlatformDownloads({
  downloads,
  fallbackHref,
}: {
  downloads: Download[];
  fallbackHref: string;
}) {
  const intelDownload = downloads.find((build) => build.os === "macos" && build.architecture === "x64");

  return (
    <div className="flex flex-col gap-9">
      {platforms.map((platform) => {
        const architecture = platform.id === "macos" ? "arm64" : "x64";
        const download = downloads.find((build) => build.os === platform.id && build.architecture === architecture);

        return (
          <section key={platform.id} aria-labelledby={`${platform.id}-title`} className="flex flex-col gap-3">
            <div className="flex min-h-8 items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <img src={platform.icon} alt="" width={18} height={18} className="size-4.5 object-contain invert" />
                <h2 id={`${platform.id}-title`} className="text-sm font-medium">
                  {platform.name}
                </h2>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {platform.id === "macos" ? "Apple silicon" : "Intel / AMD · x64"}
              </span>
            </div>
            <a
              href={download?.href ?? fallbackHref}
              aria-label={download ? `Download ${download.label}` : `View ${platform.name} releases`}
              className={cn(
                buttonVariants({
                  variant: "outline",
                  className: "w-full rounded-sm border-foreground font-mono uppercase",
                }),
              )}
            >
              {download ? (
                <ArrowDownIcon data-icon="inline-start" aria-hidden="true" />
              ) : (
                <ArrowUpRightIcon data-icon="inline-start" aria-hidden="true" />
              )}
              {download ? "Download" : "View releases"}
            </a>
            {platform.id === "macos" && (
              <p className="text-xs leading-5 text-muted-foreground">
                On an Intel Mac?{" "}
                <a
                  href={intelDownload?.href ?? fallbackHref}
                  className="underline underline-offset-4 transition-colors hover:text-blue-600"
                >
                  {intelDownload ? "Download the Intel build." : "View Intel releases."}
                </a>
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
