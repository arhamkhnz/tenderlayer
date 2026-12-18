import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "@keyline-icons/react";

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="relative isolate grid scroll-mt-28 items-center gap-8 py-12 md:scroll-mt-36 md:grid-cols-2 md:py-16 lg:grid-cols-[1fr_1.2fr_1fr] xl:gap-12 xl:py-20"
    >
      <div aria-hidden="true" className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-neutral-50" />
      <h2 id="philosophy-title" className="home-heading md:self-end lg:self-center">
        Your business. <span className="block text-neutral-500">Your data.</span>
      </h2>
      <div className="relative isolate mx-auto w-full max-w-lg md:col-start-2 md:row-span-2 md:row-start-1 lg:row-span-1 lg:translate-x-[-5%]">
        <div
          aria-hidden="true"
          className="absolute -inset-y-4 inset-x-0 -z-10 bg-[radial-gradient(var(--color-blue-700)_0.8px,transparent_1px)] bg-size-[5px_5px] mask-[radial-gradient(ellipse_closest-side,black_45%,transparent_100%)] opacity-25"
        />
        <Image
          src="/images/philosophy/local-desktop.svg"
          alt="Retro desktop with TenderLayer selected beside folder, save, and document icons"
          width={640}
          height={480}
          className="mx-auto h-auto w-[88%]"
        />
      </div>
      <div className="flex max-w-md flex-col items-start md:self-start lg:-mb-2 lg:self-center">
        <p className="text-xl leading-snug tracking-tight text-pretty xl:text-[1.375rem]">
          Your contracts, payroll and invoices stay on your computer.{" "}
          <span className="text-neutral-600">
            Work offline, without an account, and back up your data whenever you choose.
          </span>
        </p>
        <Link
          href="/privacy"
          className="animated-link mt-3 inline-flex min-h-11 items-center gap-2 hover:text-blue-700"
        >
          <span className="animated-underline">Read our privacy policy</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
