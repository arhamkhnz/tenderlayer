import type { ReactNode } from "react";

import SiteHeader from "./_components/site-header";

export default function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <SiteHeader />
      <div
        data-site-content
        className="min-h-[calc(100dvh-4.5rem)] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-foreground [&_a:focus-visible]:outline-offset-4"
      >
        {children}
      </div>
    </>
  );
}
