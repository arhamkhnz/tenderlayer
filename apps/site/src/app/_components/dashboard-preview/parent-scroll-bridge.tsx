"use client";

import { useEffect } from "react";

export function ParentScrollBridge() {
  useEffect(() => {
    const parent = window.parent;
    if (parent === window) return;

    try {
      if (parent.location.origin !== window.location.origin) return;
    } catch {
      return;
    }

    const forwardScroll = (event: WheelEvent) => {
      if (event.ctrlKey || event.defaultPrevented) return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('[data-slot="select-content"], [data-slot="dropdown-menu-content"], [role="dialog"]')
      )
        return;

      const unit =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? parent.innerHeight
            : 1;

      event.preventDefault();
      parent.scrollBy({ left: event.deltaX * unit, top: event.deltaY * unit, behavior: "instant" });
    };

    window.addEventListener("wheel", forwardScroll, { passive: false });
    return () => window.removeEventListener("wheel", forwardScroll);
  }, []);

  return null;
}
