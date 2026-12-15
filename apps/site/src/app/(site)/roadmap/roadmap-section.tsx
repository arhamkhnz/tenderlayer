import { sectionHeading, sectionList, sectionRow } from "../_components/shared/section-page";

const stages = [
  {
    stage: "Now",
    title: "Awarded contracts",
    description:
      "We’re building the tools to manage work after a win, from assigning employees to a site to preparing payroll and tracking invoices. Some screens in the alpha still use sample data.",
  },
  {
    stage: "Next",
    title: "Upcoming bids",
    description:
      "We plan to help teams check eligibility, gather documents and track submission deadlines. Each bid will have a history so you can look back at what you submitted and how it turned out.",
  },
  {
    stage: "Later",
    title: "Collaboration and automation",
    description:
      "We’re exploring shared access, optional local network and cloud sync, and an assistant for preparing bids. Your team will review important declarations before submission.",
  },
];

export default function RoadmapSection() {
  return (
    <ol className={sectionList}>
      {stages.map(({ stage, title, description }, i) => (
        <li key={stage} id={stage.toLowerCase()} className={`${sectionRow} scroll-mt-28`}>
          <div className="flex items-center gap-3 font-mono text-xs leading-5 tracking-wider text-foreground uppercase">
            <span aria-hidden="true" className="flex gap-1">
              {stages.map((step, j) => (
                <span key={step.stage} className={j === i ? "size-2 bg-blue-700" : "size-2 bg-neutral-200"} />
              ))}
            </span>
            {stage}
          </div>
          <div>
            <h2 className={sectionHeading}>{title}</h2>
            <p className="mt-4 text-pretty">{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
