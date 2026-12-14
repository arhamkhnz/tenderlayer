import type { Metadata } from "next";

export function pageMetadata(name: string, path: string, description: string): Metadata {
  const title = `${name} · TenderLayer`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "TenderLayer", type: "website" },
    twitter: { title, description, card: "summary_large_image" },
  };
}
