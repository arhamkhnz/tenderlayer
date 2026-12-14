import Image from "next/image";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@tenderlayer/ui/components/tabs";

import SectionLabel from "../shared/section-label";

const features = [
  {
    title: "Departments & Contracts",
    headline: ["Every contract,", "from start to finish."],
    intro:
      "Manage awarded work across departments, keep track of contractual obligations and maintain a complete record of every contract.",
    cards: [
      {
        image: "/images/product/department-building.webp",
        title: "Organize work by department",
        description: "Keep contracts, locations and awarded work organized by department.",
      },
      {
        image: "/images/product/contract-signing.webp",
        title: "Keep a contract history",
        description: "Track agreements, amendments, contract values and important deadlines.",
      },
    ],
  },
  {
    title: "People & Payroll",
    headline: ["Take care of the people", "behind the work."],
    intro:
      "Manage your workforce across contracts and locations, from employee records and assignments to salaries and payroll.",
    cards: [
      {
        image: "/images/product/workforce-team.webp",
        title: "Manage your workforce",
        description: "Keep employee records, contract assignments and work locations together.",
      },
      {
        image: "/images/product/payroll-calendar.webp",
        title: "Simplify your payroll",
        description: "Manage salaries, deductions and payslips in one place.",
      },
    ],
  },
  {
    title: "Billing & Finance",
    headline: ["Know where", "every penny goes."],
    intro: "Keep track of what comes in, what goes out and everything your business needs to account for.",
    cards: [
      {
        image: "/images/product/invoice-payment.webp",
        title: "Stay on top of billing",
        description: "Create invoices and keep track of outstanding payments.",
      },
      {
        image: "/images/product/expense-receipt.webp",
        title: "Keep your expenses in order",
        description: "Manage purchases and financial records across contracts.",
      },
    ],
  },
];

export default function ProductSection() {
  return (
    <section id="product" aria-labelledby="product-title" className="scroll-mt-28 md:scroll-mt-36">
      <Tabs
        orientation="vertical"
        defaultValue={features[0].title}
        className="grid grid-cols-1 items-start gap-x-3 gap-y-8 lg:grid-cols-12"
      >
        <div className="lg:sticky lg:top-24 lg:col-span-2 lg:min-w-52">
          <h2 id="product-title" className="mb-6 lg:mb-9 lg:pr-7 lg:[&>span]:w-full">
            <SectionLabel icon={<path d="M0 0h3v3H0zM4 0h3v3H4zM0 4h3v3H0zM4 4h3v3H4z" />}>Product</SectionLabel>
          </h2>
          <TabsList aria-label="Product areas" variant="line" className="flex w-full gap-0 p-0 lg:gap-1.5">
            {features.map(({ title }) => (
              <TabsTrigger
                key={title}
                value={title}
                className="group/topic h-auto min-h-11 flex-none cursor-pointer rounded-none border-0 border-b border-border px-0 py-1 text-left font-normal leading-[1.2] tracking-[0.01em] whitespace-normal text-neutral-500 transition-colors duration-200 hover:text-foreground focus-visible:outline-offset-2 after:hidden data-active:text-blue-700 data-active:hover:text-blue-700 motion-reduce:transition-none lg:min-h-0"
              >
                {title}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-blue-700 transition-transform duration-300 ease-out group-hover/topic:scale-x-100 group-focus-visible/topic:scale-x-100 group-data-active/topic:scale-x-100 motion-reduce:transition-none"
                />
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <div className="min-w-0 lg:col-span-9 lg:col-start-4">
          {features.map((feature) => (
            <TabsContent
              key={feature.title}
              value={feature.title}
              className="grid grid-cols-1 gap-x-3 lg:grid-cols-9 [&[hidden]]:hidden"
            >
              <h3 className="col-span-full bg-[linear-gradient(to_top,var(--border)_1px,transparent_1px)] bg-size-[100%_1lh] text-[2rem] leading-[2.4375rem] font-normal tracking-[-0.01em] font-features-['ss02','ss03'] min-[801px]:text-[3.5rem] min-[801px]:leading-[3.875rem] min-[801px]:tracking-[-0.02em]">
                {feature.headline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h3>
              <p className="mt-6 text-base leading-[1.4] font-[350] tracking-[0.01em] text-neutral-700 lg:col-span-4 lg:mt-8">
                {feature.intro}
              </p>
              <div className="col-span-full mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-10">
                {feature.cards.map(({ image, title, description }) => (
                  <article key={title}>
                    <Image
                      src={image}
                      alt=""
                      width={1448}
                      height={1086}
                      sizes="(min-width: 1440px) 498px, (min-width: 1024px) 37vw, (min-width: 640px) 50vw, 100vw"
                      className="h-auto w-full rounded-sm"
                    />
                    <h4 className="mt-4 text-pretty text-2xl leading-tight font-normal tracking-[-0.01em]">{title}</h4>
                    <p className="mt-2 text-pretty text-base leading-[1.4] font-[350] tracking-[0.01em] text-neutral-600">
                      {description}
                    </p>
                  </article>
                ))}
              </div>
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </section>
  );
}
