import { seoDescription } from "../_lib/product-metadata";
import DownloadSection from "./_components/download/download-section";
import FaqSection from "./_components/faq/faq-section";
import HeroSection from "./_components/hero/hero-section";
import OpenSourceSection from "./_components/open-source/open-source-section";
import PhilosophySection from "./_components/philosophy/philosophy-section";
import ProductSection from "./_components/product/product-section";
import TrackerSection from "./_components/tracker/tracker-section";
import WhySection from "./_components/why/why-section";

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TenderLayer",
    description: seoDescription,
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
        <div className="mx-auto max-w-360 safe-inline font-sans md:[--gutter:2.5rem]">
          <div className="py-20 md:py-26 xl:py-32">
            <WhySection />
          </div>
          <div className="grid grid-cols-1 gap-y-20 md:gap-y-28 xl:gap-y-36">
            <ProductSection />
            <TrackerSection />
            <div className="grid grid-cols-1 gap-y-20 md:gap-y-28">
              <PhilosophySection />
              <OpenSourceSection />
            </div>
            <FaqSection />
          </div>
        </div>
        <DownloadSection />
      </main>
    </>
  );
}
