import type { Metadata } from "next";

import { fontMono, fontSans, fontSerif } from "@tenderlayer/fonts/next";

import {
  homepageHeadline,
  seoDescription as description,
  seoTitle as title,
  socialMetadata,
} from "./_lib/product-metadata";

import "@tenderlayer/ui/globals.css";

import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tenderlayer.com"),
  title,
  description,
  alternates: { canonical: "/" },
  robots: {
    googleBot: {
      "max-image-preview": "large",
    },
  },
  ...socialMetadata(homepageHeadline, description, "/"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      style={{ colorScheme: "light" }}
      className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} overscroll-y-none scrollbar-width:none [&::-webkit-scrollbar]:hidden`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
