import Link from "next/link";

import { cn } from "cn";

import tenderlayerIcon from "@tenderlayer/ui/assets/icon.svg";
import { buttonVariants } from "@tenderlayer/ui/components/button";

import { desktop as release } from "../../_lib/downloads";
import { repositoryUrl } from "../../_lib/github";
import GitHubStarCount from "../shared/github-star-count";
import HeaderSurface from "./header-surface";
import MobileNavigation from "./mobile-navigation";
import SiteNavigation from "./site-navigation";

const navigation = [
  { label: "Product", href: "/#product" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Changelog", href: "/changelog" },
];
const resources = [
  { label: "Documentation", href: "/docs" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/#faq" },
  { label: "Feedback", href: `${repositoryUrl}/issues` },
];

export default function SiteHeader() {
  return (
    <HeaderSurface className="sticky top-0 z-50 w-full bg-background pt-[env(safe-area-inset-top,0px)] text-foreground [--site-accent:var(--color-blue-700)] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-(--site-accent) [&_a:focus-visible]:outline-offset-4">
      <div className="mx-auto flex min-h-18 max-w-360 items-center justify-between gap-6 safe-inline max-[400px]:gap-2 max-[400px]:[--gutter:0.75rem] md:[--gutter:2.5rem] xl:grid xl:grid-cols-12 xl:gap-x-3">
        <Link
          href="/"
          aria-label={release.isAlpha ? "TenderLayer Alpha home" : "TenderLayer home"}
          className="flex w-fit shrink-0 items-center gap-2 xl:col-span-3"
        >
          <img
            className="size-5 shrink-0 -translate-y-0.5 max-[360px]:hidden"
            src={tenderlayerIcon.src}
            alt=""
            width={20}
            height={20}
            loading="eager"
          />
          <span className="brand-wordmark -translate-y-0.5 text-2xl leading-none">TenderLayer</span>
          {release.isAlpha && (
            <span className="rounded-sm bg-blue-700/10 px-1.5 py-px font-mono text-[10px] leading-4 font-medium tracking-wide text-blue-700 uppercase">
              Alpha
            </span>
          )}
        </Link>

        <SiteNavigation navigation={navigation} resources={resources} />

        <div className="flex items-center justify-self-end gap-4 max-[400px]:gap-2 xl:col-span-5">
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
            <GitHubStarCount />
          </a>
          <Link
            href="/downloads"
            className={cn(buttonVariants({ className: "rounded-sm px-4 font-mono uppercase max-[400px]:px-2" }))}
          >
            Download
          </Link>
          <MobileNavigation
            navigation={navigation}
            resources={resources}
            repositoryUrl={repositoryUrl}
            starCount={<GitHubStarCount />}
          />
        </div>
      </div>
    </HeaderSurface>
  );
}
