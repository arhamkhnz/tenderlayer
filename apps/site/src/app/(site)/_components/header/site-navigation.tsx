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

import NavigationLink from "../shared/navigation-link";

type NavigationItem = { label: string; href: string };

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
      <NavigationMenuList className="gap-6 font-sans text-sm leading-5 font-normal text-neutral-700">
        {navigation.map(({ label, href }) => (
          <NavigationMenuItem key={href}>
            <NavigationMenuLink
              render={<NavigationLink href={href} />}
              closeOnClick
              className="site-nav-link animated-link inline-flex h-8 cursor-pointer rounded-sm p-0 font-normal"
            >
              <span className="animated-underline">{label}</span>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger className="site-nav-link animated-link inline-flex h-8 cursor-pointer rounded-sm p-0 font-normal gap-1.5 [&>svg]:top-0 [&>svg]:ml-0 [&>svg]:size-2.5">
            <span className="animated-underline">Resources</span>
          </NavigationMenuTrigger>
          <NavigationMenuContent className="site-nav-resources w-60 p-0">
            <ul className="flex flex-col divide-y divide-foreground/10">
              {resources.map(({ label, href }) => (
                <li key={href}>
                  <NavigationMenuLink
                    render={<NavigationLink href={href} />}
                    closeOnClick
                    className="site-nav-link animated-link min-h-11 w-full justify-between gap-6 px-4 py-3 font-normal text-neutral-700"
                  >
                    <span className="animated-underline">{label}</span>
                    {href.startsWith("https:") && <ArrowUpRight className="size-3.5" aria-hidden="true" />}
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
