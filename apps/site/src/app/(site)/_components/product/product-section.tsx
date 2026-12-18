import Image from "next/image";

import { cn } from "cn";

import ScreenshotFrame from "../../../_components/dashboard-preview/screenshot-frame";
import ProductTabs from "./product-tabs";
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

export default function ProductSection() {
  return (
    <section id="product" aria-labelledby="product-title" className="scroll-mt-28 md:scroll-mt-36">
      <h2 id="product-title" className="home-heading">
        Everything after the tender.
        <span className="block text-neutral-500">Contracts, people and finances.</span>
      </h2>
      <ProductTabs
        areas={areas.map(({ name, headline, description, artwork, Preview }) => ({
          name,
          headline,
          description,
          preview: (
            <>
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
                    <Preview />
                  </div>
                </ScreenshotFrame>
              </div>
            </>
          ),
        }))}
      />
    </section>
  );
}
