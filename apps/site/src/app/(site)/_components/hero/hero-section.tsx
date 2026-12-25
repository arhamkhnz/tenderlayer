import Image from "next/image";

import DashboardWindow from "../../../_components/dashboard-preview/dashboard-window";
import PlatformDownloads from "../shared/platform-downloads";
import HeroBirds from "./hero-birds";

export default function HeroSection() {
  return (
    <section
      id="workspace-title"
      aria-labelledby="hero-title"
      className="mx-auto flex max-w-308 scroll-mt-24 flex-col items-center safe-inline pt-16 text-center max-[360px]:pt-10 sm:pt-20 md:[--gutter:2.5rem]"
    >
      <h1
        id="hero-title"
        className="max-w-3xl text-balance font-sans text-[2.75rem] leading-[1.08] font-light tracking-[-0.045em] font-features-['ss02','ss03'] max-[360px]:text-4xl sm:text-6xl lg:text-[4rem]"
      >
        The tender management software we always wanted.
      </h1>
      <p className="mt-5 max-w-5xl text-pretty text-base leading-7 text-neutral-500 sm:text-lg">
        <span className="block">An open source workspace for tenders, contracts, invoices and payroll.</span>
        <span className="block">Built from real business needs, with your data in your hands.</span>
      </p>
      <div className="mt-8">
        <PlatformDownloads />
      </div>
      <div className="relative isolate mt-4 w-screen shrink-0 overflow-hidden sm:mt-6">
        <Image
          src="/hero-sky-halftone.webp"
          loading="eager"
          fetchPriority="high"
          alt=""
          fill
          className="pointer-events-none -z-10 object-cover object-center mask-[linear-gradient(to_bottom,transparent_0%,transparent_6%,rgb(0_0_0/0.04)_13%,rgb(0_0_0/0.24)_22%,rgb(0_0_0/0.58)_31%,rgb(0_0_0/0.88)_42%,black_52%)]"
          sizes="100vw"
        />
        <HeroBirds />
        <figure
          aria-label="TenderLayer dashboard preview"
          className="no-scrollbar relative z-10 mx-auto max-w-308 overflow-x-auto safe-inline pt-12 pb-6 sm:pt-16 sm:pb-10 md:[--gutter:2.5rem] min-[1232px]:overflow-visible"
        >
          <DashboardWindow />
        </figure>
      </div>
    </section>
  );
}
