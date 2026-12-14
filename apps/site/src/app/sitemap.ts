import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://tenderlayer.com" },
    { url: "https://tenderlayer.com/downloads" },
    { url: "https://tenderlayer.com/roadmap" },
    { url: "https://tenderlayer.com/changelog" },
    { url: "https://tenderlayer.com/docs" },
    { url: "https://tenderlayer.com/privacy" },
    { url: "https://tenderlayer.com/about" },
  ];
}
