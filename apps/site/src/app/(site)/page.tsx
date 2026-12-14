import DownloadSection from "./_components/download/download-section";
import FaqSection from "./_components/faq/faq-section";
import HeroSection from "./_components/hero/hero-section";
import OpenSourceSection from "./_components/open-source/open-source-section";
import PhilosophySection from "./_components/philosophy/philosophy-section";
import ProductSection from "./_components/product/product-section";
import WhySection from "./_components/why/why-section";

export default function Page() {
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
        <div className="mx-auto grid max-w-360 grid-cols-1 gap-y-20 px-6 pt-14 pb-20 font-sans md:gap-y-36 md:px-10 md:pt-28 md:pb-36">
          <WhySection />
          <ProductSection />
          <PhilosophySection />
          <OpenSourceSection />
          <FaqSection />
        </div>
        <DownloadSection />
      </main>
    </>
  );
}
