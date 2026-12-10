"use client";

import Link from "next/link";

import { ArrowUpRight } from "@keyline-icons/react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@tenderlayer/ui/components/navigation-menu";

type NavigationLink = { label: string; href: string };

export default function SiteNavigation({
  navigation,
  resources,
}: {
  navigation: NavigationLink[];
  resources: NavigationLink[];
}) {
  return (
    <NavigationMenu aria-label="Primary" delay={50} closeDelay={50} className="hidden xl:flex xl:justify-self-center">
      <NavigationMenuList>
        {navigation.map(({ label, href }) => (
          <NavigationMenuItem key={href}>
            <NavigationMenuLink render={<Link href={href} />} closeOnClick className="animated-link">
              <span className="animated-underline">{label}</span>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger className="animated-link">
            <span className="animated-underline">Resources</span>
          </NavigationMenuTrigger>
          <NavigationMenuContent className="w-60">
            <ul className="flex flex-col divide-y divide-foreground/10">
              {resources.map(({ label, href }) => (
                <li key={href}>
                  <NavigationMenuLink
                    variant="menu"
                    render={<Link href={href} />}
                    closeOnClick
                    className="animated-link"
                  >
                    <span className="animated-underline">{label}</span>
                    {href.startsWith("https:") && <ArrowUpRight aria-hidden="true" />}
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
