import type { ReactNode } from "react";

import { Maximize, Minus, X } from "@keyline-icons/react";

export default function ScreenshotFrame({ children, title = "TenderLayer" }: { children: ReactNode; title?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_4px_16px_0_rgb(0_0_0/0.08)] md:shadow-[0_10px_64px_0_rgb(0_0_0/0.2)]">
      <div
        aria-hidden="true"
        className="grid grid-cols-[3.25rem_1fr_3.25rem] items-center border-b border-black/5 bg-[#f7f7f7] px-2.5 py-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.65)] select-none"
      >
        <div className="flex items-center gap-2 [&>span]:flex [&>span]:size-3 [&>span]:cursor-pointer [&>span]:items-center [&>span]:justify-center [&>span]:rounded-full [&>span]:shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)] [&>span]:transition-[background-color,transform] [&>span]:duration-150 [&>span:active]:scale-[0.92] [&_svg]:size-1.5 [&_svg]:text-black/55 [&_svg]:opacity-0 [&_svg]:transition-opacity [&_svg]:duration-150 motion-reduce:[&>span]:transition-none motion-reduce:[&_svg]:transition-none">
          <span className="group/window-control bg-[#ff5f57] hover:bg-[#e0443e]">
            <X strokeWidth={3} className="group-hover/window-control:opacity-100" aria-hidden="true" />
          </span>
          <span className="group/window-control bg-[#febc2e] hover:bg-[#dea123]">
            <Minus strokeWidth={3} className="group-hover/window-control:opacity-100" aria-hidden="true" />
          </span>
          <span className="group/window-control bg-[#28c840] hover:bg-[#1aab29]">
            <Maximize strokeWidth={3} className="group-hover/window-control:opacity-100" aria-hidden="true" />
          </span>
        </div>
        <span className="text-center text-xs leading-4 font-medium tracking-[0.1px] text-[rgb(40_36_30/0.62)]">
          {title}
        </span>
        <span />
      </div>
      {children}
    </div>
  );
}
