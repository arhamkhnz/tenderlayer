import SectionLabel from "../shared/section-label";

export default function WhySection() {
  return (
    <section id="why" aria-labelledby="why-title" className="scroll-mt-28 md:scroll-mt-36">
      <div className="relative @container">
        <h2 id="why-title" className="mb-6 lg:absolute lg:top-[2.22cqw] lg:mb-0 lg:-translate-y-1/2">
          <SectionLabel
            icon={
              <>
                <path d="M2 0h3v1h1v3H5v1H2V4H1V1h1zM2 6h3v1H2z" />
                <path d="M0 0h1v1H0zM6 0h1v1H6zM0 4h1v1H0zM6 4h1v1H6z" opacity=".55" />
              </>
            }
          >
            Why TenderLayer
          </SectionLabel>
        </h2>
        <p className="text-pretty text-[1.75rem] leading-[1.14] font-light tracking-[-0.045em] font-features-['ss02','ss03'] sm:text-4xl lg:indent-[25%] lg:text-[3.9cqw]">
          Winning a tender is just the beginning.{" "}
          <span className="text-neutral-500">
            When payroll and invoices live in separate files, it’s hard to see where a contract stands. We built
            TenderLayer to bring it all together so you can see who worked on each contract, what you billed, and what’s
            still owed.
          </span>
        </p>
      </div>
    </section>
  );
}
