import Link from "next/link";

const updates = [
  {
    href: "/roadmap#next",
    label: "Roadmap",
    title: "Preparing for the next bid",
    description: "See our plans for checking eligibility, gathering documents and tracking submission deadlines.",
    icon: "M2 1h2v1h5v1h5v7H9V9H4v6H2zM4 4v3h6v1h2V5H8V4z",
  },
  {
    href: "/changelog#v0.1.0-alpha.14",
    label: "Changelog",
    title: "Backup and restore",
    description: "Export all your organizations in one file and keep a recovery copy when you restore a backup.",
    icon: "M1 1h12v2h2v12H1zM4 3v4h7V3H9v3H7V3zM4 10v3h8v-3z",
  },
];

export default function ProjectUpdates() {
  return (
    <nav aria-label="Project updates" className="grid md:grid-cols-2 md:gap-8 lg:gap-12 xl:gap-16">
      {updates.map(({ href, label, title, description, icon }) => (
        <Link
          key={href}
          href={href}
          className="group animated-link grid grid-cols-[auto_1fr_auto] items-start gap-x-4 border-t pt-6 first:mb-7 md:first:mb-0 lg:gap-x-6 lg:pt-8"
        >
          <span className="relative grid size-12 place-items-center overflow-hidden rounded-sm bg-neutral-50 lg:size-16">
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(var(--color-blue-700)_0.7px,transparent_0.8px)] bg-size-[4px_4px] opacity-20"
            />
            <svg aria-hidden="true" viewBox="0 0 16 16" className="relative size-6 fill-blue-700 lg:size-8">
              <path fillRule="evenodd" d={icon} />
            </svg>
          </span>
          <div>
            <span className="font-mono text-xs tracking-wider text-neutral-600 uppercase">{label}</span>
            <p className="mt-1 text-2xl leading-tight tracking-tight">
              <span className="animated-underline">{title}</span>
            </p>
            <p className="mt-2 max-w-sm text-pretty leading-relaxed text-neutral-600">{description}</p>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="mt-1 size-5 fill-none stroke-current transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
          >
            <path d="M2 10h15m-6-6 6 6-6 6" strokeWidth="1.5" />
          </svg>
        </Link>
      ))}
    </nav>
  );
}
