import type { ReactNode } from "react";

import SiteFooter from "./_components/footer/site-footer";
import SiteHeader from "./_components/header/site-header";

export default function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <SiteHeader />
      <div
        data-site-content
        className="flex min-h-[calc(100dvh-var(--header-height))] flex-col [&_a:focus-visible]:outline [&_a:focus-visible]:outline-foreground [&_a:focus-visible]:outline-offset-4 [&>main]:w-full [&>main]:grow"
      >
        {children}
        <SiteFooter />
      </div>
    </>
  );
}
