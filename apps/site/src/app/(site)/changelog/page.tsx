import PageLink from "../_components/shared/page-link";
import SectionPage, { sectionHeading, sectionList, sectionRow } from "../_components/shared/section-page";
import { releaseTag } from "../_lib/downloads";
import { pageMetadata } from "../_lib/page-metadata";
import { archiveUrl, getReleases } from "./releases";

export const metadata = pageMetadata(
  "Changelog",
  "/changelog",
  "Browse recent TenderLayer desktop releases, improvements and downloads for macOS and Windows.",
);

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export default async function ChangelogPage() {
  const releases = await getReleases();

  return (
    <SectionPage
      title="What’s new in TenderLayer."
      intro="Recent changes to the desktop app for macOS and Windows."
      sidebar={<PageLink href={archiveUrl}>All releases on GitHub</PageLink>}
    >
      <ol className={sectionList}>
        {releases.map(({ tag, date, title, description }) => {
          const url = `${archiveUrl}/tag/${encodeURIComponent(tag)}`;
          return (
            <li key={tag} id={tag} className={`${sectionRow} scroll-mt-28`}>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs leading-5 text-foreground">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 bg-blue-700" />
                  {tag}
                </span>
                <time dateTime={date} className="text-neutral-600">
                  {dateFormat.format(new Date(date))}
                </time>
              </div>
              <article className="min-w-0 wrap-anywhere">
                <h2 className={sectionHeading}>{title}</h2>
                <p className="mt-4 text-pretty">{description}</p>
                <div className="mt-6 flex flex-wrap gap-6 text-sm">
                  {tag === releaseTag && <PageLink href="/downloads">Download</PageLink>}
                  {tag === "v0.1.0-alpha.14" && <PageLink href="/docs#backups">Backup guide</PageLink>}
                  <PageLink href={url} aria-label={`Release notes and downloads for ${tag} on GitHub`}>
                    Release on GitHub
                  </PageLink>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </SectionPage>
  );
}
