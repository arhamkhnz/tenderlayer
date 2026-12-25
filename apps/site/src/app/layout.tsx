import type { Metadata, Viewport } from "next";

import { fontMono, fontSans, fontSerif } from "@tenderlayer/fonts/next";

import { detectOperatingSystem } from "@/lib/platform";
import { release } from "@/release-data.json";

import {
  homepageHeadline,
  seoDescription as description,
  seoTitle as title,
  socialMetadata,
} from "./_lib/product-metadata";

import "./site.css";

export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL("https://tenderlayer.com"),
  other: process.env.SITE_BUILD_NUMBER
    ? { "tenderlayer-build": `${release.version}+build.${process.env.SITE_BUILD_NUMBER}` }
    : {},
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
      suppressHydrationWarning
      style={{ colorScheme: "light" }}
      className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} overscroll-y-none scroll-pt-[env(safe-area-inset-top,0px)] scrollbar-width:none [&::-webkit-scrollbar]:hidden`}
    >
      <head>
        {/* Set the platform before the browser parses either download button. */}
        <script
          id="detect-platform"
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.dataset.platform = (${detectOperatingSystem.toString()})(navigator);`,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
