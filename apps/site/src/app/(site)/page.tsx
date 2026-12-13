import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TenderLayer",
    url: "https://tenderlayer.com",
  };

  return (
    <div className="flex flex-col gap-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <main id="main-content">
        <HeroSection />
        <WhySection />
      </main>
    </div>
  );
}
