import type { Metadata } from "next";

import { socialMetadata } from "../../_lib/product-metadata";

export function pageMetadata(name: string, path: string, description: string): Metadata {
  const title = `${name} · TenderLayer`;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMetadata(title, description, path),
  };
}
