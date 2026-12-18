import Image from "next/image";

import PageLink from "../_components/shared/page-link";
import SectionPage from "../_components/shared/section-page";
import { repositoryUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";

export const metadata = pageMetadata(
  "About",
  "/about",
  "How a family-run outsourcing business led to TenderLayer, an open-source desktop app for contract work.",
);

export default function AboutPage() {
  return (
    <SectionPage
      title="It started in our family business."
      intro="My family runs an outsourcing business. Every contract we won meant another set of people, sites and payments to keep track of."
      sidebar={<PageLink href="https://arhamkhnz.com">Arham Khan</PageLink>}
    >
      <div className="flex max-w-xl flex-col gap-8 md:gap-10">
        <div className="space-y-5">
          <h2 className="text-3xl font-normal tracking-tight text-foreground">One contract, many spreadsheets.</h2>
          <p>
            A simple question like “Who worked at this site last month, and have we been paid?” meant looking through
            employee records, payroll sheets and invoices. As we took on more work, it got harder to piece the answers
            together.
          </p>
          <p>
            We tried free and paid tools before building a web app for our own team. TenderLayer is the next version of
            that idea, built for the desktop so our records stay on our computer and we can work offline.
          </p>
        </div>
        <Image
          src="/images/about/spreadsheets-to-folder.webp"
          alt="Loose spreadsheets flowing into a single blue folder"
          width={1774}
          height={887}
          sizes="(min-width: 624px) 576px, calc(100vw - 48px)"
          className="h-auto w-full rounded-sm"
        />
        <div className="space-y-5">
          <h2 className="text-3xl font-normal tracking-tight text-foreground">Building in the open.</h2>
          <p>
            Our way of running contracts is only one example. If your team handles a handover or a pay run differently,
            I’d love to hear how it works. Those details help shape what we build next.
          </p>
          <div className="flex flex-wrap gap-6 pt-3 text-sm">
            <PageLink href={`${repositoryUrl}/issues/new`}>Share your experience</PageLink>
            <PageLink href="/roadmap">See the roadmap</PageLink>
          </div>
        </div>
      </div>
    </SectionPage>
  );
}
