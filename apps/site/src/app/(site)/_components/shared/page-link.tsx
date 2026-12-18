import { ArrowUpRight } from "@keyline-icons/react";

import NavigationLink from "./navigation-link";

type PageLinkProps = {
  href: string;
  children: string;
  showExternalIcon?: boolean;
  "aria-label"?: string;
};

export default function PageLink({ href, children, showExternalIcon = true, ...props }: PageLinkProps) {
  return (
    <NavigationLink
      {...props}
      href={href}
      className="animated-link inline-flex max-w-full items-center gap-1 align-baseline text-foreground hover:text-blue-700"
    >
      <span className="animated-underline">{children}</span>
      {showExternalIcon && href.startsWith("https:") && (
        <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
      )}
    </NavigationLink>
  );
}
