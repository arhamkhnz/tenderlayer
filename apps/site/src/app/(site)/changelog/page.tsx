import { Minus, Plus, Tag } from "@keyline-icons/react";

import { limits } from "@/release-data.json";

import NavigationLink from "../_components/shared/navigation-link";
import PageLink from "../_components/shared/page-link";
import SectionPage from "../_components/shared/section-page";
import { desktop } from "../_lib/downloads";
import { archiveUrl, repositoryUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";
import { releases } from "./releases";

export const metadata = pageMetadata(
  "Changelog",
  "/changelog",
  "See the latest features, improvements and bug fixes in TenderLayer.",
);

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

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
      sidebar={<PageLink href={archiveUrl}>Desktop releases on GitHub</PageLink>}
    >
      <ol className="max-w-[66ch] divide-y border-b">
        {releases.map(({ date, sections, developer }, index) => (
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
                {sections.map(({ tag, title, description, groups, compareUrl, sourceUrl }) => (
                  <section key={tag} id={tag} className="grid scroll-mt-28 gap-4">
                    <h2 className="text-2xl font-normal tracking-tight text-foreground">
                      <NavigationLink href={`#${encodeURIComponent(tag)}`} className="hover:text-blue-700">
                        {title}
                      </NavigationLink>
                    </h2>
                    {description && <p className="text-pretty text-neutral-600">{description}</p>}
                    {groups.map(({ heading, items }) => (
                      <div key={heading}>
                        <h3 className="font-medium text-foreground">{heading}</h3>
                        <Items items={items} />
                      </div>
                    ))}
                    {tag.startsWith("v") && (
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                        {tag === desktop.tag && <PageLink href="/downloads">Download</PageLink>}
                        <PageLink href={`${archiveUrl}/tag/${encodeURIComponent(tag)}`} showExternalIcon={false}>
                          Release notes
                        </PageLink>
                        {compareUrl && <PageLink href={compareUrl}>Full changelog</PageLink>}
                      </div>
                    )}
                    {sourceUrl && <PageLink href={sourceUrl}>View source</PageLink>}
                  </section>
                ))}
                {developer.length > 0 && (
                  <details className="text-sm">
                    <summary className="cursor-pointer text-neutral-600 hover:text-blue-700">
                      Developer updates ({developer.length})
                    </summary>
                    <Items items={developer} />
                  </details>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
      <footer className="mt-6 max-w-[66ch] space-y-2 text-sm leading-6 text-neutral-600">
        <p>
          This page covers up to {limits.releases} releases each for Desktop and Tracker, plus the last {limits.days}{" "}
          days of website updates.
        </p>
        <p>
          For earlier changes, see <PageLink href={archiveUrl}>Desktop releases</PageLink>,{" "}
          <PageLink href={`${repositoryUrl}/tags`}>Tracker tags</PageLink> or{" "}
          <PageLink href={`${repositoryUrl}/commits/main/apps/site/`}>website commits</PageLink> on GitHub.
        </p>
      </footer>
    </SectionPage>
  );
}
