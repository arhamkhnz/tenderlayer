import { connection } from "next/server";

import { getDesktopRelease } from "../_lib/downloads";
import { archiveUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";
import PlatformDownloads from "./platform-downloads";

export const metadata = pageMetadata(
  "Downloads",
  "/downloads",
  "Download TenderLayer for macOS and Windows. Choose the build for your computer and keep your business data in your hands.",
);

export default async function DownloadsPage() {
  // Avoid caching the archive fallback as a page when the first lookup fails.
  await connection();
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
