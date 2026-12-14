import Image from "next/image";
import Link from "next/link";

import { Download } from "@keyline-icons/react";
import { cn } from "cn";

import { buttonVariants } from "@tenderlayer/ui/components/button";

export default function DownloadSection() {
  return (
    <section
      aria-labelledby="download-title"
      className="relative isolate overflow-hidden px-6 pt-4 pb-24 text-center md:pb-40"
    >
      <Image
        src="/hero-sky.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-bottom mask-[linear-gradient(transparent_5%,black_105%)]"
      />
      <Image src="/tenderlayer-app-icon.webp" alt="" width={88} height={88} className="mx-auto size-18 md:size-22" />
      <h2
        id="download-title"
        className="mt-5 text-balance text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] font-light tracking-[-0.045em] font-features-['ss02','ss03']"
      >
        Try TenderLayer.
      </h2>
      <p className="mt-4 text-balance text-base text-neutral-700">Early alpha for macOS and Windows.</p>
      <Link href="/downloads" className={cn(buttonVariants(), "mt-7 h-11 gap-2 rounded-sm px-5 font-mono uppercase")}>
        <Download aria-hidden="true" />
        Download
      </Link>
    </section>
  );
}
