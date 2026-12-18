import type { Metadata } from "next";

import { fontMono, fontSans, fontSerif } from "@tenderlayer/fonts/next";

import { detectOperatingSystem } from "@/lib/platform";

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
      suppressHydrationWarning
      style={{ colorScheme: "light" }}
      className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} overscroll-y-none scrollbar-width:none [&::-webkit-scrollbar]:hidden`}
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
