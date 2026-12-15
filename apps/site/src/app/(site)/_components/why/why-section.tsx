export default function WhySection() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="w-full scroll-mt-28 text-left text-[clamp(1.75rem,3.25vw,3rem)] leading-[1.06] font-light tracking-[-0.04em] text-balance font-features-['ss02','ss03'] md:scroll-mt-36 lg:text-pretty"
    >
      <h2 id="why-title" className="sr-only">
        Why TenderLayer
      </h2>
      <p className="text-neutral-500">
        Winning a tender is just the beginning. When payroll and invoices live in separate files, it’s hard to see where
        a contract stands.
      </p>
      <p className="mt-[0.5em] text-foreground">We built TenderLayer to bring it all together.</p>
    </section>
  );
}
