"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "cn";

export default function HeaderSurface({ children, className }: { children: ReactNode; className: string }) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting);
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="-mb-px h-px pointer-events-none" />
      <header
        data-scrolled={scrolled}
        className={cn(
          "border-b border-transparent shadow-none transition-[border-color,box-shadow] duration-200 data-[scrolled=true]:border-neutral-200/70 data-[scrolled=true]:shadow-sm data-[scrolled=true]:shadow-black/5 motion-reduce:transition-none",
          className,
        )}
      >
        {children}
      </header>
    </>
  );
}
