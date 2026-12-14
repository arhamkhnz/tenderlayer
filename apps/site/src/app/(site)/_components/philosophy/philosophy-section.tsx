import Image from "next/image";

import SectionLabel from "../shared/section-label";

export default function PhilosophySection() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="scroll-mt-28 md:scroll-mt-36">
      <div className="flex flex-col items-center text-center">
        <div className="pr-7">
          <SectionLabel icon={<path fillRule="evenodd" d="M0 0h7v5H4v1h2v1H1V6h2V5H0zM1 1v3h5V1z" />}>
            Local by design
          </SectionLabel>
        </div>
        <h2
          id="philosophy-title"
          className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] font-light tracking-[-0.045em] font-features-['ss02','ss03']"
        >
          Your business. <span className="block">Your data.</span>
        </h2>
        <p className="mt-5 max-w-[70ch] text-balance text-base leading-[1.5] font-[350] text-neutral-700">
          Business software shouldn&apos;t come at the cost of owning your data.
          <br />
          Everything stays on your computer, accessible even when you&apos;re offline.
        </p>
      </div>
      <Image
        src="/images/philosophy/local-desktop.svg"
        alt="Retro desktop with TenderLayer selected beside folder, save, and document icons"
        width={640}
        height={480}
        className="mx-auto mt-6 h-auto w-[85%] max-w-[34rem] filter-[grayscale(1)_contrast(0.94)]"
      />
    </section>
  );
}
