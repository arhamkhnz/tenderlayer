import { connection } from "next/server";

import DownloadSection from "./_components/download/download-section";
import FaqSection from "./_components/faq/faq-section";
import HeroSection from "./_components/hero/hero-section";
import OpenSourceSection from "./_components/open-source/open-source-section";
import PhilosophySection from "./_components/philosophy/philosophy-section";
import ProductSection from "./_components/product/product-section";
import ProjectUpdates from "./_components/project-updates/project-updates";
import WhySection from "./_components/why/why-section";

export default async function Page() {
  await connection();
  const today = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    month: "numeric",
    year: "numeric",
  }).formatToParts(new Date());
  const year = Number(today.find((part) => part.type === "year")?.value);
  const month = Number(today.find((part) => part.type === "month")?.value);
  // Day zero of this month is the last day of the previous payroll period.
  const payrollEnd = new Date(Date.UTC(year, month - 1, 0));
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TenderLayer",
    url: "https://tenderlayer.com",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <main id="main-content">
        <HeroSection />
        <div className="mx-auto max-w-360 px-6 font-sans md:px-10">
          <div className="py-20 md:py-26 xl:py-32">
            <WhySection />
          </div>
          <div className="grid grid-cols-1 gap-y-20 md:gap-y-28 xl:gap-y-36">
            <ProductSection payrollEnd={payrollEnd} />
            <div className="grid gap-y-20 md:gap-y-28">
              <PhilosophySection />
              <div className="grid gap-y-10 md:gap-y-14">
                <OpenSourceSection />
                <ProjectUpdates />
              </div>
            </div>
            <FaqSection />
          </div>
        </div>
        <DownloadSection />
      </main>
    </>
  );
}
