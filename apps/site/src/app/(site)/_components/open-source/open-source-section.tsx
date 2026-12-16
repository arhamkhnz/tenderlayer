import Image from "next/image";

import { ArrowUpRight } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

import { repositoryUrl } from "../../_lib/github";

export default function OpenSourceSection() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="grid scroll-mt-28 grid-cols-1 items-center gap-8 md:scroll-mt-36 md:grid-cols-2 lg:gap-12 xl:gap-16"
    >
      <div>
        <h2 id="open-source-title" className="home-heading">
          Help shape <span className="block text-neutral-500">TenderLayer.</span>
        </h2>
        <p className="mt-6 max-w-md text-xl leading-snug tracking-tight text-pretty text-neutral-700">
          We built TenderLayer for our family business and made it open source. Tell us what your team still tracks by
          hand, or contribute a fix on GitHub.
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
      <div className="relative isolate overflow-hidden bg-neutral-800">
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
