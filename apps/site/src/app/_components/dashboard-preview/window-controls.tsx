import { MaximizeIcon, MinusIcon, XIcon } from "@keyline-icons/react";

export function WindowControls() {
  return (
    <div
      role="group"
      aria-label="Window controls"
      className="absolute inset-y-0 left-4 flex items-center gap-2.25 [&>button]:grid [&>button]:size-3.5 [&>button]:place-items-center [&>button]:rounded-full [&>button]:p-0 [&>button]:shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)] [&>button]:transition-[background-color,transform] [&>button]:duration-150 [&>button]:outline-none [&>button:focus-visible]:ring-2 [&>button:focus-visible]:ring-ring [&>button:active]:scale-[0.92] [&_svg]:size-1.5 [&_svg]:text-black/55 [&_svg]:opacity-0 [&_svg]:transition-opacity [&_svg]:duration-150 motion-reduce:[&>button]:transition-none motion-reduce:[&_svg]:transition-none"
    >
      <button type="button" aria-label="Close window" className="group/window-control bg-[#ff5f57] hover:bg-[#e0443e]">
        <XIcon strokeWidth={3} className="group-hover/window-control:opacity-100" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Minimize window"
        className="group/window-control bg-[#febc2e] hover:bg-[#dea123]"
      >
        <MinusIcon strokeWidth={3} className="group-hover/window-control:opacity-100" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Maximize window"
        className="group/window-control bg-[#28c840] hover:bg-[#1aab29]"
      >
        <MaximizeIcon strokeWidth={3} className="group-hover/window-control:opacity-100" aria-hidden="true" />
      </button>
    </div>
  );
}
