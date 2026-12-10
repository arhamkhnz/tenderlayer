import Link from "next/link";

import { cn } from "cn";

import tenderlayerIcon from "@tenderlayer/ui/assets/icon.svg";
import { buttonVariants } from "@tenderlayer/ui/components/button";

import { getStargazerCount } from "../_lib/github";
import GitHubStarCount from "./github-star-count";
import HeaderSurface from "./header-surface";
import MobileNavigation from "./mobile-navigation";
import ReleaseVersion from "./release-version";
import SiteNavigation from "./site-navigation";

const repositoryUrl = "https://github.com/arhamkhnz/tenderlayer";
const navigation = [
  { label: "Product", href: "/#workspace-title" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Changelog", href: `${repositoryUrl}/releases` },
];
const resources = [
  { label: "Documentation", href: `${repositoryUrl}#readme` },
  { label: "About", href: "/#why-title" },
  { label: "Feedback", href: `${repositoryUrl}/issues` },
];

export default async function SiteHeader() {
  const starCount = await getStargazerCount();

  return (
    <HeaderSurface className="sticky top-0 z-50 w-full bg-background text-foreground [--site-accent:var(--color-blue-600)] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-(--site-accent) [&_a:focus-visible]:outline-offset-4">
      <div className="mx-auto flex min-h-18 max-w-360 items-center justify-between gap-6 px-6 md:px-10 xl:grid xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-8">
        <Link href="/" aria-label="TenderLayer home" className="flex w-fit shrink-0 items-center gap-2">
          <img
            className="size-5 shrink-0 -translate-y-0.5"
            src={tenderlayerIcon.src}
            alt=""
            width={20}
            height={20}
            loading="eager"
          />
          <span className="brand-wordmark -translate-y-0.5 text-2xl leading-none">TenderLayer</span>
        </Link>

        <SiteNavigation navigation={navigation} resources={resources} />

        <div className="flex items-center justify-self-end gap-4">
          <ReleaseVersion />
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
            <GitHubStarCount compact starCount={starCount} />
          </a>
          <Link href="/downloads" className={cn(buttonVariants({ className: "rounded-sm px-4 font-mono uppercase" }))}>
            Download
          </Link>
          <MobileNavigation
            navigation={navigation}
            resources={resources}
            repositoryUrl={repositoryUrl}
            starCount={starCount}
          />
        </div>
      </div>
    </HeaderSurface>
  );
}
