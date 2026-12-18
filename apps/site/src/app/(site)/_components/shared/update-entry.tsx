import type { ReactNode } from "react";

import { Link as LinkIcon } from "@keyline-icons/react";

import { sectionHeading, sectionRow } from "./section-page";

type UpdateEntryProps = {
  id: string;
  label: string;
  icon: ReactNode;
  title: string;
  description?: string;
  date?: ReactNode;
  children?: ReactNode;
};

export default function UpdateEntry({ id, label, icon, title, description, date, children }: UpdateEntryProps) {
  return (
    <li id={id} className={`${sectionRow} group min-w-0 scroll-mt-28 wrap-anywhere`}>
      <a
        href={`#${encodeURIComponent(id)}`}
        className="group/link flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs leading-5 text-foreground hover:text-blue-700 group-target:text-blue-700"
      >
        <span className="inline-flex min-w-0 items-center gap-2">
          {icon}
          {label}
        </span>
        {date}
        <LinkIcon
          aria-hidden="true"
          className="ml-auto size-3.5 opacity-0 transition-opacity group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
        />
      </a>
      <div>
        <h2 className={sectionHeading}>{title}</h2>
        {description && <p className="mt-3 text-pretty text-neutral-600">{description}</p>}
      </div>
      {children}
    </li>
  );
}
