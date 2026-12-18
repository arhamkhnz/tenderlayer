import { Tag } from "@keyline-icons/react";

import PageLink from "../_components/shared/page-link";
import SectionPage from "../_components/shared/section-page";
import UpdateEntry from "../_components/shared/update-entry";
import { desktop } from "../_lib/downloads";
import { archiveUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";
import { releases } from "./releases";

export const metadata = pageMetadata(
  "Changelog",
  "/changelog",
  "Browse recent TenderLayer desktop releases, improvements and downloads for macOS and Windows.",
);

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export default function ChangelogPage() {
  return (
    <SectionPage
      title={
        <>
          What’s new in <span className="text-neutral-500">TenderLayer.</span>
        </>
      }
      intro="See what changed in each desktop release and download the latest build for macOS or Windows."
      sidebar={<PageLink href={archiveUrl}>All releases on GitHub</PageLink>}
    >
      <ol className="max-w-[66ch] divide-y border-b">
        {releases.map(({ tag, date, title, description }) => (
          <UpdateEntry
            key={tag}
            id={tag}
            label={tag}
            icon={<Tag aria-hidden="true" className="size-4 text-blue-700" />}
            date={
              <time dateTime={date} className="text-neutral-500">
                {dateFormat.format(new Date(date))}
              </time>
            }
            title={title}
            description={description}
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {tag === desktop.tag && <PageLink href="/downloads">Download</PageLink>}
              <PageLink
                href={`${archiveUrl}/tag/${encodeURIComponent(tag)}`}
                aria-label={`Release notes for ${tag} on GitHub`}
              >
                Release notes
              </PageLink>
            </div>
          </UpdateEntry>
        ))}
      </ol>
    </SectionPage>
  );
}
