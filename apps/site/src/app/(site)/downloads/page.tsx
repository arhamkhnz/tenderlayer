import type { Metadata } from "next";

import { socialMetadata } from "../../_lib/product-metadata";
import { getDesktopRelease } from "../_lib/downloads";
import { archiveUrl } from "../_lib/github";
import PlatformDownloads from "./platform-downloads";

const description =
  "Download TenderLayer for macOS and Windows. Choose the build for your computer and keep your business data in your hands.";

export const metadata: Metadata = {
  title: "Download TenderLayer for macOS and Windows",
  description,
  alternates: { canonical: "/downloads" },
  ...socialMetadata("Download TenderLayer", description, "/downloads"),
};

export default async function DownloadsPage() {
  const release = await getDesktopRelease();
  const releaseDate = release?.date;
  const updatedDate = releaseDate
    ? new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(releaseDate))
    : null;

  return (
    <main id="main-content" className="mx-auto flex max-w-xl flex-col gap-8 px-6 py-14 sm:py-20 md:px-10 lg:py-24">
      <div className="flex justify-center">
        <img
          src="/tenderlayer-app-icon.webp"
          alt="TenderLayer"
          width={128}
          height={128}
          loading="eager"
          className="size-28 object-contain sm:size-32"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-9">
        <header className="flex flex-col items-center gap-3 text-center">
          <h1 className="sr-only">Download TenderLayer</h1>
          <p className="font-mono text-3xl leading-tight font-light tracking-tight sm:text-4xl">
            {release?.version ?? "Downloads"}
          </p>
          {releaseDate && (
            <p className="font-mono text-xs leading-5 text-muted-foreground">
              Last updated <time dateTime={releaseDate}>{updatedDate}</time>
            </p>
          )}
        </header>
        <PlatformDownloads downloads={release?.downloads ?? []} fallbackHref={archiveUrl} />
      </div>
    </main>
  );
}
