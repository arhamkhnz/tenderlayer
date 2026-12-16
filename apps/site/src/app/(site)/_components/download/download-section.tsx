import Image from "next/image";

import HeroBirds from "../hero/hero-birds";
import PlatformDownloads from "../shared/platform-downloads";

export default function DownloadSection() {
  return (
    <section
      aria-labelledby="download-title"
      className="relative isolate overflow-hidden px-6 pt-24 pb-32 text-center md:pt-32 md:pb-40 lg:pt-36 lg:pb-44"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[45%] sm:h-[60%] lg:h-[80%] xl:h-full">
        <Image
          src="/download-sky-halftone.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom mask-[linear-gradient(transparent,black_20%)]"
        />
      </div>
      <HeroBirds />
      <Image
        src="/tenderlayer-app-icon.webp"
        alt=""
        width={64}
        height={64}
        className="mx-auto size-16 drop-shadow-md"
      />
      <h2 id="download-title" className="home-heading mt-5">
        Get TenderLayer.
      </h2>
      <p className="mt-4 text-balance leading-relaxed text-neutral-700 sm:text-lg">
        Free and open source. Built for macOS and Windows.
      </p>
      <div className="mt-7">
        <PlatformDownloads compact />
      </div>
      <p className="mt-4 text-sm text-neutral-600">Early alpha. Use test records for now.</p>
    </section>
  );
}
