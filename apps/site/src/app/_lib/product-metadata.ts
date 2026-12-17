import type { Metadata } from "next";

export const productCategory = "Tender and Contract Management Software";
export const seoTitle = `TenderLayer | ${productCategory}`;
export const seoDescription =
  "Manage tenders, contracts, employees, payroll, and invoices with TenderLayer. A desktop app that keeps your business data on your computer.";

const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TenderLayer" }];

export function socialMetadata(
  title: string,
  description: string,
  url: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { title, description, url, siteName: "TenderLayer", locale: "en_IN", type: "website", images },
    twitter: { title, description, card: "summary_large_image", images },
  };
}
