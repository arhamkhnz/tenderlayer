"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import Link from "next/link";

import { ArrowUpRight, ChevronDown, MenuIcon, XIcon } from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";

import NavigationLink from "./navigation-link";
import ReleaseVersion from "./release-version";

type NavigationItem = { label: string; href: string };

export default function MobileNavigation({
  navigation,
  resources,
  repositoryUrl,
  starCount,
}: {
  navigation: NavigationItem[];
  resources: NavigationItem[];
  repositoryUrl: string;
  starCount: ReactNode;
}) {
  const menuId = useId();
  const resourcesId = useId();
  const menuRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [presented, setPresented] = useState(false);
  const [resourcesExpanded, setResourcesExpanded] = useState(false);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const desktop = window.matchMedia("(min-width: 80rem)");
    const syncOpen = () => {
      const isOpen = menu.matches(":popover-open");
      setOpen(isOpen);
      if (!isOpen) {
        void Promise.allSettled(menu.getAnimations().map((animation) => animation.finished)).then(() => {
          if (!menu.matches(":popover-open")) {
            setPresented(false);
            setResourcesExpanded(false);
          }
        });
      }
    };
    const prepareOpening = (event: Event) => {
      if ((event as ToggleEvent).newState === "open") setPresented(true);
    };
    const closeOnDesktop = () => {
      if (desktop.matches && menu.matches(":popover-open")) menu.hidePopover();
    };
    menu.addEventListener("toggle", syncOpen);
    menu.addEventListener("beforetoggle", prepareOpening);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      menu.removeEventListener("toggle", syncOpen);
      menu.removeEventListener("beforetoggle", prepareOpening);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!presented) return;
    const content = document.querySelector<HTMLElement>("[data-site-content]");
    if (!content) return;
    const previousInert = content.inert;
    content.inert = true;
    return () => {
      content.inert = previousInert;
    };
  }, [presented]);

  const closeMenu = () => menuRef.current?.hidePopover();

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="rounded-sm xl:hidden"
        popoverTarget={menuId}
        popoverTargetAction="toggle"
        aria-controls={menuId}
        aria-expanded={open}
      >
        {open ? <XIcon aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
        <span className="sr-only">{open ? "Close navigation menu" : "Open navigation menu"}</span>
      </Button>
      <nav
        ref={menuRef}
        id={menuId}
        popover="auto"
        aria-label="Mobile"
        className="mobile-navigation-popover"
        data-presented={presented ? "" : undefined}
      >
        <div className="flex flex-1 flex-col px-6 pt-4 pb-8 md:px-10">
          <ul className="flex flex-col divide-y divide-dashed divide-border font-sans text-2xl font-normal text-neutral-700">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <NavigationLink
                  href={href}
                  onClick={closeMenu}
                  className="animated-link block py-5 hover:text-blue-700 focus-visible:text-blue-700"
                >
                  <span className="animated-underline">{label}</span>
                </NavigationLink>
              </li>
            ))}
            <li className="py-5">
              <button
                type="button"
                aria-expanded={resourcesExpanded}
                aria-controls={resourcesId}
                onClick={() => setResourcesExpanded((expanded) => !expanded)}
                className="animated-link flex w-full items-center justify-between gap-4 text-left hover:text-blue-700 focus-visible:text-blue-700"
              >
                <span className="animated-underline">Resources</span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 transition-transform duration-240 ease-[cubic-bezier(.22,1,.36,1)] in-aria-expanded:rotate-180 motion-reduce:transition-none"
                />
              </button>
              <ul id={resourcesId} hidden={!resourcesExpanded} className="pt-5 text-base">
                {resources.map(({ label, href }) => (
                  <li key={href}>
                    <NavigationLink
                      href={href}
                      onClick={closeMenu}
                      className="animated-link flex min-h-11 w-fit items-center gap-2 hover:text-blue-700 focus-visible:text-blue-700"
                    >
                      <span className="animated-underline">{label}</span>
                      {href.startsWith("https:") && <ArrowUpRight className="size-4" aria-hidden="true" />}
                    </NavigationLink>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
        <div className="flex shrink-0 flex-col gap-4 px-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-10">
          <Button
            nativeButton={false}
            variant="outline"
            className="w-full rounded-sm border-foreground font-mono uppercase"
            render={<Link href={repositoryUrl} onClick={closeMenu} />}
          >
            View source
            {starCount}
          </Button>
          <ReleaseVersion className="inline-flex self-center" onClick={closeMenu} />
        </div>
      </nav>
    </>
  );
}
