import { Suspense } from "react";

import { headers } from "next/headers";
import Image from "next/image";

import { detectOperatingSystem, type DownloadPlatform } from "@/lib/platform";

import dashboard from "../../../../../../docs/assets/dashboard.png";
import { getDownloads } from "../_lib/downloads";
import HeroBirds from "./hero-birds";
import HeroDownloads from "./hero-downloads";
import ScreenshotFrame from "./screenshot-frame";

async function Downloads({ initialPlatform }: { initialPlatform: DownloadPlatform }) {
  return <HeroDownloads downloads={await getDownloads()} initialPlatform={initialPlatform} />;
}

export default async function HeroSection() {
  const requestHeaders = await headers();
  const initialPlatform: DownloadPlatform = {
    os: detectOperatingSystem({ userAgent: requestHeaders.get("user-agent") ?? "" }),
    architecture: "unknown",
  };

  return (
    <section
      id="workspace-title"
      aria-labelledby="hero-title"
      className="mx-auto flex max-w-308 scroll-mt-24 flex-col items-center px-6 pt-16 pb-16 text-center sm:pt-20 sm:pb-20 md:px-10"
    >
      <h1
        id="hero-title"
        className="max-w-3xl text-balance font-sans text-[2.75rem] leading-[1.08] font-light tracking-[-0.045em] font-features-['ss02','ss03'] sm:text-6xl lg:text-[4rem]"
      >
        The tender management software we always wanted.
      </h1>
      <p className="mt-5 max-w-5xl text-pretty text-base leading-7 text-neutral-500 sm:text-lg">
        <span className="block">An open source workspace for tenders, contracts, invoices and payroll.</span>
        <span className="block">Built from real business needs, with your data in your hands.</span>
      </p>
      <div className="mt-8">
        <Suspense fallback={<HeroDownloads downloads={[]} initialPlatform={initialPlatform} />}>
          <Downloads initialPlatform={initialPlatform} />
        </Suspense>
      </div>
      <div className="relative isolate mt-4 w-screen shrink-0 overflow-hidden px-6 pt-12 pb-6 sm:mt-6 sm:pt-16 sm:pb-10 md:px-10">
        <Image
          src="/hero-sky.webp"
          loading="eager"
          alt=""
          fill
          className="pointer-events-none -z-10 object-cover object-center"
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,white_0%,white_6%,rgb(255_255_255/0.96)_13%,rgb(255_255_255/0.76)_22%,rgb(255_255_255/0.42)_31%,rgb(255_255_255/0.12)_42%,transparent_52%)]"
        />
        <HeroBirds />
        <figure className="relative z-10 mx-auto max-w-5xl">
          <ScreenshotFrame>
            <Image
              src={dashboard}
              alt="TenderLayer dashboard showing active contracts, employees, bids won, and financial summaries."
              className="block h-auto w-full"
              sizes="(min-width: 1104px) 1024px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 48px)"
            />
          </ScreenshotFrame>
        </figure>
      </div>
    </section>
  );
}
