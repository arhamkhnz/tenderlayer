import type { ReactNode } from "react";

export default function ScreenshotFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_4px_16px_0_rgb(0_0_0/0.08)] md:shadow-[0_10px_64px_0_rgb(0_0_0/0.2)]">
      {children}
    </div>
  );
}
