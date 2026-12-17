"use client";

import type { ComponentProps } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationLinkProps = ComponentProps<"a"> & { href: string };

export default function NavigationLink({ href, ...props }: NavigationLinkProps) {
  const pathname = usePathname();

  // Native anchors scroll again even when the URL already has this hash.
  if (pathname === "/" && href.startsWith("/#")) {
    return <a href={href.slice(1)} {...props} />;
  }

  return <Link href={href} {...props} />;
}
