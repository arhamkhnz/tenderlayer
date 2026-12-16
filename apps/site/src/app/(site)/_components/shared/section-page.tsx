import type { ReactNode } from "react";

export const sectionList = "max-w-[66ch] divide-y border-b";
export const sectionRow = "grid gap-4 py-9 first:pt-0 md:py-10";
export const sectionHeading = "text-3xl font-normal tracking-tight text-foreground";

type PageProps = {
  title: ReactNode;
  intro: ReactNode;
  children: ReactNode;
  sidebar: ReactNode;
};

export default function SectionPage({ title, intro, children, sidebar }: PageProps) {
  // Compensate for the wider left side bearings of the display font.
  const initial = typeof title === "string" ? title[0] : "";
  const headingInset = initial === "I" ? "xl:-ml-1.5" : initial === "G" ? "xl:-ml-0.75" : "";

  return (
    <main
      id="main-content"
      className="mx-auto grid max-w-360 grid-cols-1 content-start gap-x-3 px-6 pt-14 pb-24 md:px-10 md:pt-24 md:pb-36 lg:grid-cols-12"
    >
      <header className="mb-12 md:mb-20 lg:col-span-9 lg:col-start-4">
        <h1
          className={`text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] font-light tracking-[-0.045em] text-balance font-features-['ss02','ss03'] ${headingInset}`}
        >
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-neutral-600 md:text-lg">{intro}</p>
      </header>
      <div className="mb-10 text-sm leading-5 lg:sticky lg:top-28 lg:col-span-3 lg:row-start-2 lg:mb-0 lg:max-w-56 lg:self-start">
        {sidebar}
      </div>
      <div className="min-w-0 text-base leading-7 text-neutral-700 lg:col-span-9 lg:col-start-4">{children}</div>
    </main>
  );
}
