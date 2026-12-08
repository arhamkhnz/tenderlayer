import { ArrowUpRight, ChevronDown, CodeXml, Menu } from "@keyline-icons/react";
import { cn } from "cn";
import Link from "next/link";

import tenderlayerIcon from "@tenderlayer/ui/assets/icon.svg";
import { buttonVariants } from "@tenderlayer/ui/components/button";

const repositoryUrl = "https://github.com/arhamkhnz/tenderlayer";
const navigation = [
  { label: "Product", href: "/#workspace-title" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "About", href: "/#why-title" },
];
const resources = [
  { label: "Documentation", href: `${repositoryUrl}#readme` },
  { label: "Releases", href: `${repositoryUrl}/releases` },
  { label: "Feedback", href: `${repositoryUrl}/issues` },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background text-foreground [--site-accent:var(--color-indigo-600)] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-(--site-accent) [&_a:focus-visible]:outline-offset-4 [&_summary:focus-visible]:outline-2 [&_summary:focus-visible]:outline-(--site-accent) [&_summary:focus-visible]:outline-offset-4">
      <div className="mx-auto flex min-h-20 max-w-360 items-center justify-between gap-6 px-6 md:px-10 xl:grid xl:grid-cols-[minmax(0,1fr)_38rem_minmax(0,1fr)] xl:gap-0">
        <Link href="/" aria-label="TenderLayer home" className="flex w-fit shrink-0 items-center gap-2">
          <img className="size-5 shrink-0" src={tenderlayerIcon.src} alt="" width={20} height={20} />
          <span className="brand-wordmark text-2xl leading-none">TenderLayer</span>
        </Link>

        <nav aria-label="Primary" className="hidden px-6 xl:block">
          <ul className="flex items-center gap-6 font-mono text-sm font-medium uppercase [&>li]:relative [&>li]:flex [&>li]:items-center [&>li+li]:pl-6 [&>li+li]:before:absolute [&>li+li]:before:top-1/2 [&>li+li]:before:left-0 [&>li+li]:before:h-4 [&>li+li]:before:w-px [&>li+li]:before:-translate-y-1/2 [&>li+li]:before:bg-foreground/25">
            <li>
              <Link href={navigation[0].href} className="inline-flex h-10 items-center hover:text-(--site-accent)">
                Product
              </Link>
            </li>
            <li>
              <details className="group relative">
                <summary className="flex h-10 cursor-pointer list-none items-center gap-2 hover:text-(--site-accent) [&::-webkit-details-marker]:hidden">
                  Resources
                  <ChevronDown className="size-3" aria-hidden="true" />
                </summary>
                <ul className="absolute top-full left-0 min-w-52 rounded border border-border bg-background p-2 shadow-sm">
                  {resources.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="flex items-center justify-between gap-6 rounded px-3 py-3 hover:bg-muted"
                      >
                        {label}
                        <ArrowUpRight className="size-3.5 text-(--site-accent)" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            {navigation.slice(1).map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-flex h-10 items-center hover:text-(--site-accent)">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end gap-3">
          <a
            href={repositoryUrl}
            className={cn(
              buttonVariants({
                variant: "outline",
                className: "hidden rounded-sm border-foreground font-mono uppercase md:inline-flex",
              }),
            )}
          >
            <CodeXml data-icon="inline-start" aria-hidden="true" />
            View source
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
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-background px-6 py-6 shadow-sm"
            >
              <ul className="divide-y divide-border font-mono text-base uppercase">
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
    </header>
  );
}
