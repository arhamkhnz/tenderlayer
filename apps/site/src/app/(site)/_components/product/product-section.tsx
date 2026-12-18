"use client";

import { useState } from "react";

import Image from "next/image";

import { cn } from "cn";

import ScreenshotFrame from "../../../_components/dashboard-preview/screenshot-frame";
import { ContractPreview, InvoicePreview, PayrollPreview } from "./record-previews";

const areas = [
  {
    name: "Departments & Contracts",
    headline: "Every contract, from start to finish.",
    description:
      "Manage awarded work across departments, keep track of contractual obligations and maintain a complete record of every contract.",
    artwork: "/images/product/departments-contracts.webp",
    Preview: ContractPreview,
  },
  {
    name: "People & Payroll",
    headline: "Take care of the people behind the work.",
    description:
      "Manage your workforce across contracts and locations, from employee records and assignments to salaries and payroll.",
    artwork: "/images/product/people-payroll.webp",
    Preview: PayrollPreview,
  },
  {
    name: "Billing & Finance",
    headline: "Know where every penny goes.",
    description: "Keep track of what comes in, what goes out and everything your business needs to account for.",
    artwork: "/images/product/billing-finance.webp",
    Preview: InvoicePreview,
  },
];

export default function ProductSection({ payrollEnd }: { payrollEnd: Date }) {
  const [selected, setSelected] = useState(0);

  return (
    <section id="product" aria-labelledby="product-title" className="scroll-mt-28 md:scroll-mt-36">
      <h2 id="product-title" className="home-heading">
        Everything after the tender.
        <span className="block text-neutral-500">Contracts, people and finances.</span>
      </h2>
      <div className="mt-10 grid gap-8 md:mt-16 lg:grid-cols-3 lg:gap-12">
        <div className="flex flex-col justify-between gap-8">
          <div role="group" aria-label="Product areas" className="flex flex-col items-start">
            {areas.map(({ name }, index) => (
              <button
                key={name}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className="min-h-11 cursor-pointer text-left text-2xl tracking-tight text-neutral-500 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 aria-pressed:text-foreground xl:text-3xl"
              >
                {name}
              </button>
            ))}
          </div>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="grid max-w-md text-xl leading-snug tracking-tight xl:text-[1.375rem]"
          >
            {areas.map(({ name, headline, description }, index) => (
              <div key={name} className={cn("col-start-1 row-start-1 lg:self-end", selected !== index && "invisible")}>
                <h3 className="text-balance">{headline}</h3>
                <p className="mt-2 text-pretty text-neutral-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid min-w-0 overflow-hidden rounded-sm bg-neutral-800 lg:col-span-2">
          {areas.map(({ name, artwork, Preview }, index) => (
            <div
              key={name}
              role="img"
              aria-label={`${name} desktop preview with sample data`}
              inert={selected !== index}
              className={cn(
                "relative isolate col-start-1 row-start-1 grid min-w-0 place-items-center px-3 py-10 motion-safe:transition-opacity motion-safe:duration-300 sm:px-[6%] sm:py-16 xl:min-h-144",
                selected !== index && "pointer-events-none opacity-0",
              )}
            >
              <Image
                src={artwork}
                alt=""
                fill
                sizes="(min-width: 1440px) 864px, (min-width: 1024px) 64vw, 100vw"
                className={cn(
                  "-z-10 object-cover opacity-80",
                  Preview === ContractPreview && "object-left",
                  Preview === PayrollPreview && "object-top-right",
                  Preview === InvoicePreview && "object-bottom-right",
                )}
              />
              <div inert className="@container w-full min-w-0 select-none">
                <ScreenshotFrame>
                  <div className="bg-background font-sans text-sm text-foreground">
                    <Preview payrollEnd={payrollEnd} />
                  </div>
                </ScreenshotFrame>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
