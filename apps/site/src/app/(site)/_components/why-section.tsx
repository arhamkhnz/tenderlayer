export default function WhySection() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="mx-auto max-w-360 scroll-mt-24 px-6 pb-16 font-sans sm:pb-20 md:px-10"
    >
      <div className="relative @container">
        <h2
          id="why-title"
          className="relative mb-6 flex h-7 w-fit items-center gap-2 rounded-l-sm bg-blue-600 px-2.5 font-mono text-xs font-medium tracking-[0.06em] text-white uppercase lg:absolute lg:top-[2.22cqw] lg:mb-0 lg:-translate-y-1/2"
        >
          <svg aria-hidden="true" viewBox="0 0 7 7" className="size-3.5 fill-current" shapeRendering="crispEdges">
            <path d="M2 0h3v1h1v3H5v1H2V4H1V1h1zM2 6h3v1H2z" />
            <path d="M0 0h1v1H0zM6 0h1v1H6zM0 4h1v1H0zM6 4h1v1H6z" opacity=".55" />
          </svg>
          Why TenderLayer
          <svg
            aria-hidden="true"
            viewBox="0 0 8 7"
            className="absolute left-full -ml-px h-full w-8 fill-blue-600"
            shapeRendering="crispEdges"
          >
            <path d="M0 0h3v1H2v1h2v2H1v1h2v1H2v1H0zM4 0h1v1H4zM4 5h1v2H4zM6 3h1v1H6z" />
            <path d="M1 1h1v1H1zM0 4h1v1H0zM3 3h1v1H3zM5 1h1v1H5zM6 5h1v1H6z" className="fill-blue-300" />
          </svg>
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
      <div
        aria-hidden="true"
        className="mt-10 h-10 bg-[radial-gradient(circle,var(--color-blue-300)_0.8px,transparent_1px)] bg-size-[5px_5px] mask-b-from-0% sm:mt-14 sm:h-14"
      />
    </section>
  );
}
