import Image from "next/image";

import { ArrowUpRight } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

import { getStargazerCount, repositoryUrl } from "../../_lib/github";
import GitHubStarCount from "../shared/github-star-count";

const artwork = {
  src: "/images/open-source/sharing-code.webp",
  width: 1774,
  height: 887,
  sizes: "(min-width: 1680px) 1248px, (min-width: 768px) calc(100vw - 27rem), 100vw",
  alt: "",
};

export default async function OpenSourceSection() {
  const starCount = await getStargazerCount();

  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="relative left-1/2 grid w-screen -translate-x-1/2 scroll-mt-28 grid-cols-1 items-center gap-y-7 md:min-h-96 md:scroll-mt-36 md:grid-cols-[minmax(0,1fr)_27rem_minmax(0,1fr)]"
    >
      {/* Frame the invitation with opposite halves of the same illustration on wider screens. */}
      <Image
        {...artwork}
        className="h-auto w-full justify-self-start md:aspect-square md:max-w-[39rem] md:object-cover md:object-left"
      />
      <div className="mx-auto max-w-md px-6 text-center md:px-2">
        <h2 id="open-source-title" className="home-heading">
          Help shape <span className="block text-neutral-500">TenderLayer.</span>
        </h2>
        <p className="mt-5 text-lg leading-snug tracking-tight text-balance text-neutral-700 lg:text-xl">
          We built TenderLayer for our family business. What would make it work better for yours? It’s open source, so
          you can share an idea or contribute a fix on GitHub.
        </p>
        <div className="mt-7 flex flex-col items-center gap-3">
          <a
            href={repositoryUrl}
            className={cn(
              buttonVariants({
                variant: "outline",
                className: "rounded-sm border-foreground font-mono uppercase",
              }),
            )}
          >
            View source
            <GitHubStarCount compact starCount={starCount} />
          </a>
          <a
            href={`${repositoryUrl}/issues`}
            className="animated-link inline-flex min-h-11 items-center gap-1.5 text-sm text-neutral-600 hover:text-blue-700 focus-visible:text-blue-700"
          >
            <span className="animated-underline">Share feedback</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
      <Image
        {...artwork}
        className="hidden aspect-square h-auto w-full max-w-[39rem] justify-self-end object-cover object-right md:block"
      />
    </section>
  );
}
