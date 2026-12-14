import Image from "next/image";

import PageLink from "../_components/shared/page-link";
import SectionPage, { sectionHeading } from "../_components/shared/section-page";
import { repositoryUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";

export const metadata = pageMetadata(
  "About",
  "/about",
  "How a family-run outsourcing business in India led to TenderLayer, an open-source desktop app for contract work.",
);

export default function AboutPage() {
  return (
    <SectionPage
      title="It started in our family business."
      intro="My family runs an outsourcing business in India. Every contract we won meant another set of people, sites and payments to keep track of."
      sidebar={
        <div className="flex items-baseline gap-3 text-sm lg:flex-col lg:gap-1">
          <p>Arham Khan</p>
          <PageLink href="https://github.com/arhamkhnz">@arhamkhnz</PageLink>
        </div>
      }
    >
      <div className="grid items-start gap-10 xl:grid-cols-2 xl:gap-14">
        <Image
          src="/images/product/contract-signing.webp"
          alt=""
          width={1448}
          height={1086}
          sizes="(min-width: 1280px) 480px, (min-width: 1024px) 70vw, 100vw"
          className="h-auto w-full rounded-sm"
        />
        <div className="max-w-xl space-y-5">
          <h2 className={sectionHeading}>One contract, many spreadsheets.</h2>
          <p>
            A simple question like “Who worked at this site last month, and have we been paid?” meant looking through
            employee records, payroll sheets and invoices. As we took on more work, it got harder to piece the answers
            together.
          </p>
          <p>
            We tried free and paid tools before building a web app for our own team. TenderLayer is the next version of
            that idea, built for the desktop so our records stay on our computer and we can work offline.
          </p>
          <h2 className={`${sectionHeading} pt-5`}>Building in the open.</h2>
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
