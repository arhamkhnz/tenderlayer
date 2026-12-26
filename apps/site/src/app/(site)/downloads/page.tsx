import PageLink from "../_components/shared/page-link";
import TrackerInstall from "../_components/tracker/tracker-install";
import { desktop as release } from "../_lib/downloads";
import { archiveUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";
import PlatformDownloads from "./platform-downloads";

export const metadata = pageMetadata(
  "Downloads",
  "/downloads",
  "Get TenderLayer Desktop for macOS or Windows and the TenderLayer browser extension.",
);

export default function DownloadsPage() {
  const releaseDate = release.date;
  const updatedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(releaseDate));

  return (
    <main
      id="main-content"
      className="mx-auto flex max-w-xl flex-col gap-8 max-md:safe-inline py-14 sm:py-20 md:px-10 lg:py-24"
    >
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
          <p className="font-mono text-3xl leading-tight font-light tracking-tight sm:text-4xl">{release.version}</p>
          <p className="font-mono text-xs leading-5 text-muted-foreground">
            Last updated <time dateTime={releaseDate}>{updatedDate}</time>
          </p>
          {release.isAlpha && (
            <p className="text-sm text-balance text-muted-foreground">
              TenderLayer Desktop is currently in alpha. Some features are still in development.
            </p>
          )}
        </header>
        <PlatformDownloads downloads={release.downloads} fallbackHref={archiveUrl} />
        <section
          id="tracker"
          aria-labelledby="tracker-title"
          className="flex scroll-mt-28 flex-col gap-3 border-t pt-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="tracker-title" className="text-sm font-medium">
              TenderLayer Tracker
            </h2>
            <span className="font-mono text-xs text-muted-foreground">Browser extension</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Track successful bid submissions and export your history as a CSV. Works independently of TenderLayer
            Desktop.
          </p>
          <TrackerInstall fullWidth />
          <div className="text-xs">
            <PageLink href="/#tracker">About Tracker</PageLink>
          </div>
        </section>
      </div>
    </main>
  );
}
