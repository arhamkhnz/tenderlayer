import type { ReactNode } from "react";

export default function SectionLabel({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="relative flex h-7 w-fit items-center gap-2 rounded-l-sm bg-blue-700 px-2.5 font-mono text-xs font-medium tracking-[0.06em] text-white uppercase">
      <svg aria-hidden="true" viewBox="0 0 7 7" className="size-3.5 fill-current" shapeRendering="crispEdges">
        {icon}
      </svg>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 8 7"
        className="absolute left-full -ml-px h-full w-8 fill-blue-700"
        shapeRendering="crispEdges"
      >
        <path d="M0 0h3v1H2v1h2v2H1v1h2v1H2v1H0zM4 0h1v1H4zM4 5h1v2H4zM6 3h1v1H6z" />
        <path d="M1 1h1v1H1zM0 4h1v1H0zM3 3h1v1H3zM5 1h1v1H5zM6 5h1v1H6z" className="fill-blue-700/40" />
      </svg>
    </span>
  );
}
