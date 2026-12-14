import Link from "next/link";

import { ArrowUpRight } from "@keyline-icons/react";

import tenderlayerIcon from "@tenderlayer/ui/assets/icon.svg";

import { repositoryUrl } from "../../_lib/github";

const groups = [
  {
    title: "Product",
    links: [
      ["Features", "/#product"],
      ["Downloads", "/downloads"],
      ["Roadmap", "/roadmap"],
      ["Changelog", "/changelog"],
    ],
  },
  {
    title: "Support",
    links: [
      ["FAQs", "/#faq"],
      ["Documentation", "/docs"],
      ["Browse issues", `${repositoryUrl}/issues`],
      ["Report a bug", `${repositoryUrl}/issues/new`],
    ],
  },
  {
    title: "Developers",
    links: [
      ["Source code", repositoryUrl],
      ["Local setup", `${repositoryUrl}#development`],
      ["Contributing", `${repositoryUrl}#contributing`],
      ["Pull requests", `${repositoryUrl}/pulls`],
    ],
  },
] as const;

const linkClass = "animated-link inline-flex items-center gap-1.5 text-neutral-300 hover:text-white";
const creatorUrl = "https://github.com/arhamkhnz";
const socialClass =
  "grid size-9 place-items-center rounded-sm opacity-75 transition-opacity hover:opacity-100 focus-visible:opacity-100";

export default function SiteFooter() {
  return (
    <footer id="footer" className="bg-primary text-primary-foreground [&_a:focus-visible]:outline-white!">
      <div className="mx-auto max-w-360 px-6 md:px-10">
        <div className="grid grid-cols-2 gap-y-10 py-12 sm:grid-cols-1 md:py-16 lg:grid-cols-12 lg:gap-x-3">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center lg:col-span-4 lg:flex-col lg:items-start">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 lg:flex-col lg:items-start lg:gap-4">
              <Link href="/" aria-label="TenderLayer home" className="inline-flex">
                <img src={tenderlayerIcon.src} alt="" width={36} height={36} className="brightness-0 invert" />
              </Link>
              <div>
                <p className="text-sm text-neutral-400">
                  Built by{" "}
                  <a href={creatorUrl} className="animated-link animated-underline text-neutral-200 hover:text-white">
                    @arhamkhnz
                  </a>
                </p>
                <div className="mt-1 -ml-2.5 flex">
                  <a href="https://x.com/arhamkhnz" aria-label="Arham Khan on X" className={socialClass}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
                      <path d="M18.9 2H22l-7.7 8.8L23.4 22h-6.8l-5.4-7.1L5 22H1.9l7.8-8.9L.9 2h7l5 6.6L18.9 2Zm-1.2 18h1.9L6.9 3.9h-2L17.7 20Z" />
                    </svg>
                  </a>
                  <a href={creatorUrl} aria-label="Arham Khan on GitHub" className={socialClass}>
                    <img src="/logo/gh.svg" alt="" width={18} height={18} className="invert" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <nav aria-label="Footer" className="contents sm:grid sm:grid-cols-3 lg:col-span-8">
            {groups.map(({ title, links }) => (
              <div key={title} className="border-l border-primary-foreground/15 pl-4 lg:pl-6">
                <h2 className="font-mono text-xs tracking-[0.06em] text-neutral-400 uppercase">{title}</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className={linkClass}>
                        <span className="animated-underline">{label}</span>
                        {href.startsWith("https:") && (
                          <ArrowUpRight aria-hidden="true" className="size-3.5 text-neutral-400" />
                        )}
                      </Link>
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
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-neutral-400">
          <small className="text-xs sm:text-sm">© {new Date().getFullYear()} TenderLayer</small>
          <div className="flex gap-5">
            <Link href="/about" className={linkClass}>
              <span className="animated-underline">About</span>
            </Link>
            <Link href="/privacy" className={linkClass}>
              <span className="animated-underline">Privacy policy</span>
            </Link>
          </div>
          <a href="#top" className={linkClass}>
            <span className="animated-underline">Back to top</span>
            <svg aria-hidden="true" viewBox="0 0 7 7" className="size-3 fill-current" shapeRendering="crispEdges">
              <path d="M3 0h1v1H3zM2 1h3v1H2zM1 2h1v1H1zM5 2h1v1H5zM0 3h1v1H0zM6 3h1v1H6zM3 2h1v5H3z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
