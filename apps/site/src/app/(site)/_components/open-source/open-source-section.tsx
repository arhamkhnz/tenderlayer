import Image from "next/image";

import { ArrowUpRight } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

import { repositoryUrl } from "../../_lib/github";
import SectionLabel from "../shared/section-label";

export default function OpenSourceSection() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="grid scroll-mt-28 grid-cols-1 items-center gap-8 md:scroll-mt-36 md:grid-cols-2 lg:gap-12 xl:gap-16"
    >
      <div>
        <SectionLabel icon={<path d="M0 0h3v2H2v1h3V2H4V0h3v2H6v2H2v1h1v2H0V5h1V2H0z" />}>Open source</SectionLabel>
        <h2
          id="open-source-title"
          className="mt-6 text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.08] font-light tracking-[-0.045em] font-features-['ss02','ss03']"
        >
          Help shape <span className="block">TenderLayer.</span>
        </h2>
        <p className="mt-5 max-w-[45ch] text-pretty text-base leading-relaxed font-[350] text-neutral-700">
          We built TenderLayer to manage contracts in our family business. Tell us what your team still tracks by hand,
          or explore the code and contribute a fix.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-6">
          <a href={repositoryUrl} className={cn(buttonVariants(), "h-10 gap-2 rounded-sm px-4")}>
            <Image src="/logo/gh.svg" alt="" width={17} height={17} className="invert" />
            View on GitHub
          </a>
          <a
            href={`${repositoryUrl}/issues/new`}
            className="animated-link inline-flex min-h-10 items-center gap-1.5 text-sm hover:text-blue-700"
          >
            <span className="animated-underline">Suggest a feature</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
      <div className="relative isolate overflow-hidden rounded-sm bg-primary brightness-[0.98]">
        {/* The screened artwork reveals these ink colours through its darkest marks. */}
        <span aria-hidden="true" className="absolute top-[10%] left-[66%] h-[18%] w-[15%] bg-blue-700" />
        <span aria-hidden="true" className="absolute top-[44.5%] left-[40%] h-[20%] w-[23%] -rotate-11 bg-blue-700" />
        <Image
          src="/images/open-source/open-code.webp"
          alt="Two hands passing a floppy disk marked with a code symbol"
          width={1448}
          height={1086}
          sizes="(min-width: 1440px) 648px, (min-width: 768px) 46vw, calc(100vw - 48px)"
          className="relative h-auto w-full mix-blend-screen filter-[grayscale(1)_contrast(1.7)]"
        />
      </div>
    </section>
  );
}
