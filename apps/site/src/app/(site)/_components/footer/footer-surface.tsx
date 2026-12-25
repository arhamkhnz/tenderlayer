"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function FooterSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = ref.current;
    if (!footer || !CSS.supports("-webkit-touch-callout", "none")) return;

    // Wait until the footer covers the visible 4px of the toolbar strip.
    const observer = new IntersectionObserver(
      ([entry]) => footer.toggleAttribute("data-at-bottom", entry.isIntersecting),
      { rootMargin: "0px 0px -4px" },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={ref} id="footer" className="bg-primary text-primary-foreground [&_a:focus-visible]:outline-white!">
      {children}
    </footer>
  );
}
