import Link from "next/link";

import { ArrowUp, ArrowUpRight } from "@keyline-icons/react";

import tenderlayerIcon from "@tenderlayer/ui/assets/icon.svg";

import { buildTime } from "@/lib/build-date";

import { repositoryUrl } from "../../_lib/github";
import NavigationLink from "../shared/navigation-link";

const copyrightYear = buildTime.getUTCFullYear();

const groups = [
  {
    title: "Product",
    links: [
      ["Features", "/#product"],
      ["Tracker extension", "/#tracker"],
      ["Downloads", "/downloads"],
      ["Roadmap", "/roadmap"],
      ["Changelog", "/changelog"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Documentation", "/docs"],
      ["Backup and restore", "/docs#backups"],
      ["FAQs", "/#faq"],
      ["Report a bug", `${repositoryUrl}/issues/new`],
    ],
  },
  {
    title: "Project",
    links: [
      ["About TenderLayer", "/about"],
      ["Source code", repositoryUrl],
      ["Contributing", `${repositoryUrl}#contributing`],
      ["Privacy policy", "/privacy"],
    ],
  },
] as const;

export default function SiteFooter() {
  return (
    <footer id="footer" className="bg-primary text-primary-foreground [&_a:focus-visible]:outline-white!">
      <div className="mx-auto max-w-360 safe-inline md:[--gutter:2.5rem]">
        <div className="grid grid-cols-2 gap-y-10 py-12 sm:grid-cols-1 md:py-16 lg:grid-cols-12 lg:gap-x-3">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center lg:col-span-4 lg:flex-col lg:items-start">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 lg:flex-col lg:items-start lg:gap-4">
              <Link href="/" aria-label="TenderLayer home" className="inline-flex">
                <img src={tenderlayerIcon.src} alt="" width={36} height={36} className="brightness-0 invert" />
              </Link>
              <div>
                <p className="text-sm text-neutral-400">
                  Built by{" "}
                  <a
                    href="https://arhamkhnz.com"
                    className="animated-link animated-underline text-neutral-200 hover:text-white"
                  >
                    @arhamkhnz
                  </a>
                </p>
                <div className="mt-1 -ml-2.5 flex">
                  <a
                    href="https://x.com/arhamkhnz"
                    aria-label="Arham Khan on X"
                    className="grid size-9 place-items-center rounded-sm opacity-75 transition-opacity hover:opacity-100 focus-visible:opacity-100"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
                      <path d="M18.9 2H22l-7.7 8.8L23.4 22h-6.8l-5.4-7.1L5 22H1.9l7.8-8.9L.9 2h7l5 6.6L18.9 2Zm-1.2 18h1.9L6.9 3.9h-2L17.7 20Z" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com/arhamkhnz"
                    aria-label="Arham Khan on GitHub"
                    className="grid size-9 place-items-center rounded-sm opacity-75 transition-opacity hover:opacity-100 focus-visible:opacity-100"
                  >
                    <img src="/logo/gh.svg" alt="" width={18} height={18} className="invert" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <nav aria-label="Footer" className="contents sm:grid sm:grid-cols-3 lg:col-span-8">
            {groups.map(({ title, links }) => (
              <div
                key={title}
                className="border-l border-primary-foreground/15 pl-4 max-sm:even:border-l-0 max-sm:even:pl-0 lg:pl-6"
              >
                <h2 className="font-mono text-xs tracking-[0.06em] text-neutral-400 uppercase">{title}</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <NavigationLink
                        href={href}
                        className="animated-link inline-flex items-center gap-1.5 text-neutral-300 hover:text-white"
                      >
                        <span className="animated-underline">{label}</span>
                        {href.startsWith("https:") && (
                          <ArrowUpRight aria-hidden="true" className="size-3.5 text-neutral-400" />
                        )}
                      </NavigationLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="border-y border-primary-foreground/15 py-4 md:py-6">
          <svg aria-hidden="true" viewBox="0 0 500 112" className="block w-full fill-current">
            <text
              x="0"
              y="82"
              textLength="494"
              lengthAdjust="spacingAndGlyphs"
              fontSize="104"
              className="brand-wordmark"
            >
              TenderLayer
            </text>
          </svg>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] text-sm text-neutral-400">
          <small className="text-xs sm:text-sm">© {copyrightYear} TenderLayer</small>
          <NavigationLink
            href="#top"
            className="animated-link inline-flex items-center gap-1.5 text-neutral-300 hover:text-white"
          >
            <span className="animated-underline">Back to top</span>
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </NavigationLink>
        </div>
      </div>
    </footer>
  );
}
