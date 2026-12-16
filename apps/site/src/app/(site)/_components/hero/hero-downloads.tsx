"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { ArrowUpRight, Download as DownloadIcon } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

import { detectDownloadPlatform, type DownloadPlatform } from "@/lib/platform";

import type { Download } from "../../_lib/downloads";

const downloadLabels: Partial<Record<DownloadPlatform["os"], string>> = {
  macos: "Download for Mac",
  windows: "Download for Windows",
};

const downloadButtonClassName = "h-11 gap-2 rounded-sm px-4 font-mono uppercase has-data-[icon=inline-start]:pl-3";

export default function HeroDownloads({
  downloads,
  initialPlatform,
  compact,
}: {
  downloads: Download[];
  initialPlatform: DownloadPlatform;
  compact?: boolean;
}) {
  const [platform, setPlatform] = useState<DownloadPlatform>(initialPlatform);

  useEffect(() => {
    let active = true;
    void detectDownloadPlatform().then((detected) => {
      if (active) setPlatform(detected);
    });
    return () => {
      active = false;
    };
  }, []);

  const preferredArchitecture =
    platform.architecture !== "unknown" ? platform.architecture : platform.os === "macos" ? "arm64" : "x64";
  const suggested = downloads.find(
    ({ os, architecture }) => os === platform.os && architecture === preferredArchitecture,
  );
  const label = downloadLabels[platform.os] ?? "Download TenderLayer";
  const platformIcon =
    platform.os === "macos" ? (
      <img
        src="/logo/apple.svg"
        alt=""
        width={13}
        height={16}
        className="translate-y-[-1.5px] shrink-0"
        data-icon="inline-start"
      />
    ) : platform.os === "windows" ? (
      <img src="/logo/windows.svg" alt="" width={16} height={16} className="shrink-0" data-icon="inline-start" />
    ) : (
      <DownloadIcon data-icon="inline-start" aria-hidden="true" />
    );

  return (
    <div className="flex flex-col items-center gap-2">
      <Link
        href={suggested?.href ?? "/downloads"}
        className={cn(buttonVariants({ size: "lg", className: downloadButtonClassName }))}
      >
        {platformIcon}
        {label}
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
