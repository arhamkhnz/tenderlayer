"use client";

import type { ComponentProps, MouseEvent } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationLinkProps = ComponentProps<"a"> & { href: string };

export default function NavigationLink({ href, onClick, ...props }: NavigationLinkProps) {
  const pathname = usePathname();

  if (!href.startsWith("#") && !href.startsWith(`${pathname}#`)) {
    return <Link href={href} onClick={onClick} {...props} />;
  }

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.currentTarget.target ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const { hash } = event.currentTarget;
    const section =
      hash === "#top" ? document.documentElement : document.getElementById(decodeURIComponent(hash.slice(1)));
    // Let the browser reveal hidden release notes when following a fragment.
    if (!section || section.closest("details:not([open])")) return;

    event.preventDefault();
    if (location.hash !== hash) history.pushState(null, "", hash);

    // Continue keyboard navigation from the destination, without jumping there first.
    if (event.detail === 0 && !section.hasAttribute("aria-hidden")) {
      const temporary = !section.hasAttribute("tabindex");
      if (temporary) section.tabIndex = -1;
      section.focus({ preventScroll: true });
      if (temporary) section.removeAttribute("tabindex");
    }

    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return <a href={href} onClick={scrollToSection} {...props} />;
}
