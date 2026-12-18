"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { ArrowUpRight, Download as DownloadIcon } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

import { detectDownloadPlatform, type DownloadPlatform } from "@/lib/platform";

import type { Download } from "../../_lib/downloads";

let platformDetection: Promise<DownloadPlatform> | undefined;

export default function HeroDownloads({ downloads, compact }: { downloads: Download[]; compact?: boolean }) {
  const [platform, setPlatform] = useState<DownloadPlatform>();

  useEffect(() => {
    let active = true;
    platformDetection ??= detectDownloadPlatform();
    void platformDetection.then((detected) => {
      if (active) setPlatform(detected);
    });
    return () => {
      active = false;
    };
  }, []);

  const suggested = downloads.find(
    ({ os, architecture }) => platform && os === platform.os && architecture === platform.architecture,
  );

  return (
    <div className="flex flex-col items-center gap-2">
      <Link
        href={suggested?.href ?? "/downloads"}
        className={cn(
          buttonVariants({
            size: "lg",
            className: "h-11 gap-2 rounded-sm px-4 font-mono uppercase has-data-[icon=inline-start]:pl-3",
          }),
        )}
      >
        <span className="hidden items-center gap-2 in-data-[platform=macos]:inline-flex">
          <img
            src="/logo/apple.svg"
            alt=""
            width={13}
            height={16}
            className="translate-y-[-1.5px]"
            data-icon="inline-start"
          />
          Download for Mac
        </span>
        <span className="hidden items-center gap-2 in-data-[platform=windows]:inline-flex">
          <img src="/logo/windows.svg" alt="" width={16} height={16} data-icon="inline-start" />
          Download for Windows
        </span>
        <span className="inline-flex items-center gap-2 in-data-[platform=macos]:hidden in-data-[platform=windows]:hidden">
          <DownloadIcon data-icon="inline-start" aria-hidden="true" />
          Download TenderLayer
        </span>
      </Link>
      <Link
        href="/downloads"
        className={cn(
          "animated-link inline-flex items-center gap-1 text-[13px] leading-5 text-muted-foreground hover:text-blue-700",
          compact && "text-neutral-700",
        )}
      >
        <span className="animated-underline">{compact ? "All downloads" : "All downloads (macOS and Windows)"}</span>
        {compact && <ArrowUpRight aria-hidden="true" className="size-3.5" />}
      </Link>
    </div>
  );
}
