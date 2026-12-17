import type { Metadata } from "next";

export const seoTitle = "TenderLayer | Open Source Tender Management";
export const homepageHeadline = "The tender management software we always wanted.";
export const seoDescription =
  "An open source, local first workspace for managing tenders, contracts, people and finances. Built for businesses that want to own their data.";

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
