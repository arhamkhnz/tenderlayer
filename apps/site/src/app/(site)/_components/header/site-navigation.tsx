"use client";

import { useEffect, useState } from "react";

import { ArrowUpRight } from "@keyline-icons/react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@tenderlayer/ui/components/navigation-menu";

import NavigationLink from "./navigation-link";

type NavigationItem = { label: string; href: string };

const navigationLinkClass = "animated-link hover:text-blue-700 focus-visible:text-blue-700";

export default function SiteNavigation({
  navigation,
  resources,
}: {
  navigation: NavigationItem[];
  resources: NavigationItem[];
}) {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const closeOnMobile = () => {
      if (!desktop.matches) setActiveItem(null);
    };
    desktop.addEventListener("change", closeOnMobile);
    return () => desktop.removeEventListener("change", closeOnMobile);
  }, []);

  return (
    <NavigationMenu
      value={activeItem}
      onValueChange={setActiveItem}
      aria-label="Primary"
      delay={50}
      closeDelay={50}
      className="hidden xl:col-span-4 xl:col-start-4 xl:flex xl:justify-self-start"
    >
      <NavigationMenuList>
        {navigation.map(({ label, href }) => (
          <NavigationMenuItem key={href}>
            <NavigationMenuLink render={<NavigationLink href={href} />} closeOnClick className={navigationLinkClass}>
              <span className="animated-underline">{label}</span>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger className={`${navigationLinkClass} data-popup-open:text-blue-700`}>
            <span className="animated-underline">Resources</span>
          </NavigationMenuTrigger>
          <NavigationMenuContent className="w-60">
            <ul className="flex flex-col divide-y divide-foreground/10">
              {resources.map(({ label, href }) => (
                <li key={href}>
                  <NavigationMenuLink
                    variant="menu"
                    render={<NavigationLink href={href} />}
                    closeOnClick
                    className={navigationLinkClass}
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
