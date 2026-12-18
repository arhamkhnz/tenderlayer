import type { ReactNode } from "react";

import PageLink from "./page-link";
import SectionPage, { sectionHeading, sectionList, sectionRow } from "./section-page";

type ReadingPageProps = {
  label: "Documentation" | "Privacy";
  title: string;
  intro: ReactNode;
  sections: { id: string; title: string; content: ReactNode }[];
};

export default function ReadingPage({ label, sections, ...props }: ReadingPageProps) {
  const index = (
    <nav aria-label="On this page">
      <p className="mb-3 font-mono text-xs leading-9 tracking-wider text-neutral-500 uppercase">On this page</p>
      <ol className="grid gap-x-6 text-sm sm:grid-cols-2 lg:block">
        {sections.map(({ id, title }) => (
          <li key={id} className="border-b py-2">
            <PageLink href={`#${id}`}>{title}</PageLink>
          </li>
        ))}
      </ol>
    </nav>
  );

  return (
    <SectionPage {...props} sidebar={index}>
      <div className={sectionList}>
        {sections.map(({ id, title, content }) => (
          <section key={id} id={id} className={`${sectionRow} scroll-mt-28`}>
            <h2 className={sectionHeading}>{title}</h2>
            <div className="space-y-4 [&_a]:border-b [&_a]:border-neutral-300 [&_li]:pl-2 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_strong]:font-medium [&_strong]:text-foreground">
              {content}
            </div>
          </section>
        ))}
      </div>
      {label === "Documentation" && (
        <div className="mt-8 text-sm">
          <PageLink href="/#faq">Frequently asked questions</PageLink>
        </div>
      )}
    </SectionPage>
  );
}
