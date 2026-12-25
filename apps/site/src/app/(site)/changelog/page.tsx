import { Minus, Plus, Tag } from "@keyline-icons/react";

import { changelog } from "@/release-data.json";

import NavigationLink from "../_components/shared/navigation-link";
import PageLink from "../_components/shared/page-link";
import SectionPage from "../_components/shared/section-page";
import { desktop } from "../_lib/downloads";
import { archiveUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";

export const metadata = pageMetadata(
  "Changelog",
  "/changelog",
  "See the latest features, improvements and bug fixes in TenderLayer.",
);

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });
const days = Object.groupBy(changelog as ChangelogEntry[], (entry) => entry.date);
const dates = Object.keys(days).sort().reverse();

function Items({ items }: { items: string[] }) {
  return (
    <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-600">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function ChangelogPage() {
  return (
    <SectionPage
      title="What’s new in TenderLayer."
      intro="Follow updates to Desktop, the Tracker extension and the website."
      sidebar={<PageLink href={archiveUrl}>Releases on GitHub</PageLink>}
    >
      <ol className="max-w-[66ch] divide-y border-b">
        {dates.map((date, index) => (
          <li key={date} className="min-w-0 wrap-anywhere first:[&>details>summary]:pt-0">
            <details open={index === 0} suppressHydrationWarning className="group animated-details">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-6 font-mono text-sm text-foreground transition-colors hover:text-blue-700 focus-visible:outline-blue-700 [&::-webkit-details-marker]:hidden">
                <Tag aria-hidden="true" className="size-4 shrink-0 text-blue-700" />
                <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                <span aria-hidden="true" className="ml-auto shrink-0">
                  <Plus className="size-5 group-open:hidden" />
                  <Minus className="hidden size-5 text-blue-700 group-open:block" />
                </span>
              </summary>
              <div className="grid gap-8 pb-8">
                {days[date]?.map(({ tag, title, groups, url }) => (
                  <section key={tag} id={tag} className="grid scroll-mt-28 gap-4">
                    <h2 className="text-2xl font-normal tracking-tight text-foreground">
                      <NavigationLink href={`#${encodeURIComponent(tag)}`} className="hover:text-blue-700">
                        {title}
                      </NavigationLink>
                    </h2>
                    {groups.map(({ heading, items }) => (
                      <div key={heading}>
                        <h3 className="font-medium text-foreground">{heading}</h3>
                        <Items items={items} />
                      </div>
                    ))}
                    {url && (
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                        {tag === desktop.tag && <PageLink href="/downloads">Download</PageLink>}
                        <PageLink href={url} showExternalIcon={false}>
                          View release
                        </PageLink>
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </SectionPage>
  );
}
