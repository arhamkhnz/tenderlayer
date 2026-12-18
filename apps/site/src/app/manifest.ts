import type { MetadataRoute } from "next";

import { seoDescription } from "./_lib/product-metadata";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TenderLayer",
    description: seoDescription,
    start_url: "/",
    display: "browser",
    icons: [192, 512].map((size) => ({
      src: `/icon/${size}`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
  };
}
