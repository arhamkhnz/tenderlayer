import { Minus, Plus, Tag } from "@keyline-icons/react";

import NavigationLink from "../_components/shared/navigation-link";
import PageLink from "../_components/shared/page-link";
import SectionPage from "../_components/shared/section-page";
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
      title="What’s new in TenderLayer."
      intro="See what changed in each desktop release and download the latest build for macOS or Windows."
      sidebar={<PageLink href={archiveUrl}>All releases on GitHub</PageLink>}
    >
      <ol className="max-w-[66ch] divide-y border-b">
        {releases.map(({ tag, date, title, description, groups, compareUrl }, index) => (
          <li key={tag} className="relative min-w-0 wrap-anywhere first:[&_summary]:pt-0">
            {/* A direct link can make the browser open this release before hydration. */}
            <details open={index === 0} suppressHydrationWarning className="group animated-details">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-6 font-mono text-xs leading-5 text-foreground transition-colors hover:text-blue-700 focus-visible:outline-blue-700 [&::-webkit-details-marker]:hidden">
                <Tag aria-hidden="true" className="size-4 shrink-0 text-blue-700" />
                <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  {tag}
                  <time dateTime={date} className="text-neutral-500">
                    {dateFormat.format(new Date(date))}
                  </time>
                </span>
                <span aria-hidden="true" className="ml-auto shrink-0">
                  <Plus className="size-5 group-open:hidden" />
                  <Minus className="hidden size-5 text-blue-700 group-open:block" />
                </span>
              </summary>
              <div className="grid gap-4 pb-8">
                {/* A fragment inside the disclosure opens it natively. Align it with the summary. */}
                <span id={tag} aria-hidden="true" className="absolute top-0 scroll-mt-28" />
                <div>
                  <h2 className="text-3xl font-normal tracking-tight text-foreground">
                    <NavigationLink href={`#${encodeURIComponent(tag)}`} className="hover:text-blue-700">
                      {title}
                    </NavigationLink>
                  </h2>
                  {description && <p className="mt-3 text-pretty text-neutral-600">{description}</p>}
                </div>
                {groups.map(({ heading, items }) => (
                  <div key={heading}>
                    <h3 className="font-medium text-foreground">{heading}</h3>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-600">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  {tag === desktop.tag && <PageLink href="/downloads">Download</PageLink>}
                  <PageLink
                    href={`${archiveUrl}/tag/${encodeURIComponent(tag)}`}
                    showExternalIcon={false}
                    aria-label={`Release notes for ${tag} on GitHub`}
                  >
                    Release notes
                  </PageLink>
                  {compareUrl && (
                    <PageLink
                      href={compareUrl}
                      showExternalIcon={false}
                      aria-label={`Full changelog for ${tag} on GitHub`}
                    >
                      Full Changelog
                    </PageLink>
                  )}
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </SectionPage>
  );
}
