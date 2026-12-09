import { ArrowUpRight, ChevronDown, Menu } from "@keyline-icons/react";
import { cn } from "cn";
import Link from "next/link";

import tenderlayerIcon from "@tenderlayer/ui/assets/icon.svg";
import { buttonVariants } from "@tenderlayer/ui/components/button";

import GitHubStarCount from "./github-star-count";
import HeaderSurface from "./header-surface";
import ReleaseVersion from "./release-version";

const repositoryUrl = "https://github.com/arhamkhnz/tenderlayer";
const navigation = [
  { label: "Product", href: "/#workspace-title" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Changelog", href: `${repositoryUrl}/releases` },
];
const resources = [
  { label: "Documentation", href: `${repositoryUrl}#readme` },
  { label: "About TenderLayer", href: "/#why-title" },
  { label: "Feedback", href: `${repositoryUrl}/issues` },
];

export default function SiteHeader() {
  return (
    <HeaderSurface className="sticky top-0 z-50 w-full bg-background text-foreground [--site-accent:var(--color-blue-600)] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-(--site-accent) [&_a:focus-visible]:outline-offset-4 [&_summary:focus-visible]:outline-2 [&_summary:focus-visible]:outline-(--site-accent) [&_summary:focus-visible]:outline-offset-4">
      <div className="mx-auto flex min-h-18 max-w-360 items-center justify-between gap-6 px-6 md:px-10 xl:grid xl:grid-cols-[minmax(0,1fr)_38rem_minmax(0,1fr)] xl:gap-0">
        <Link href="/" aria-label="TenderLayer home" className="flex w-fit shrink-0 items-center gap-2">
          <img className="size-5 shrink-0" src={tenderlayerIcon.src} alt="" width={20} height={20} loading="eager" />
          <span className="brand-wordmark text-2xl leading-none">TenderLayer</span>
        </Link>

        <nav aria-label="Primary" className="hidden px-3 xl:-ml-6 xl:block">
          <ul className="flex items-center font-sans text-sm font-medium text-neutral-700 [&>li]:flex [&>li]:items-center">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex h-8 items-center rounded-lg px-3 hover:bg-muted hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <details className="group relative">
                <summary className="flex h-8 cursor-pointer list-none items-center gap-1.5 rounded-lg px-3 hover:bg-muted hover:text-foreground group-open:bg-muted group-open:text-foreground [&::-webkit-details-marker]:hidden">
                  Resources
                  <ChevronDown className="size-2.5" aria-hidden="true" />
                </summary>
                <ul className="absolute top-full left-0 mt-3 min-w-60 rounded-xl border border-border bg-background p-2 shadow-md">
                  {resources.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="flex items-center justify-between gap-6 rounded-lg px-3 py-2.5 hover:bg-muted hover:text-foreground"
                      >
                        {label}
                        <ArrowUpRight className="size-3.5 text-(--site-accent)" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          </ul>
        </nav>

        <div className="flex items-center justify-self-end gap-3">
          <Suspense fallback={null}>
            <ReleaseVersion />
          </Suspense>
          <a
            href={repositoryUrl}
            className={cn(
              buttonVariants({
                variant: "outline",
                className: "hidden rounded-sm border-foreground font-mono uppercase md:inline-flex",
              }),
            )}
          >
            View source
            <Suspense fallback={null}>
              <GitHubStarCount compact />
            </Suspense>
          </a>
          <a
            href={`${repositoryUrl}/releases/latest`}
            className={cn(buttonVariants({ className: "rounded-sm px-4 font-mono uppercase" }))}
          >
            Download
          </a>
          <details className="group xl:hidden">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-sm border border-border hover:bg-muted [&::-webkit-details-marker]:hidden">
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Navigation menu</span>
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border bg-background px-6 py-6 shadow-sm"
            >
              <ul className="divide-y divide-border font-sans text-base font-medium">
                {[...navigation, ...resources, { label: "View source", href: repositoryUrl }].map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className="block py-4 hover:text-(--site-accent)">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </HeaderSurface>
  );
}
import { Suspense } from "react";
