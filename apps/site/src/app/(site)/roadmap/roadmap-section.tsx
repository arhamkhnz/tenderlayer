import { Circle, CircleDashed, CircleProgressHalf } from "@keyline-icons/react";

import { sectionList } from "../_components/shared/section-page";
import UpdateEntry from "../_components/shared/update-entry";

const stages = [
  {
    stage: "Now",
    icon: CircleProgressHalf,
    title: "Managing awarded contracts",
    description:
      "We’re connecting site assignments, payroll and invoices to each contract so you can see who worked where, what they earned and what’s left to collect. Some screens still show sample data.",
  },
  {
    stage: "Next",
    icon: Circle,
    title: "Preparing the next bid",
    description:
      "We plan to bring eligibility checks, required documents and deadlines together for each bid. You’ll be able to look back at what you submitted and how it turned out.",
  },
  {
    stage: "Later",
    icon: CircleDashed,
    title: "Working together",
    description:
      "We’re exploring ways to share records over a local network or the cloud. An optional bid assistant could help prepare submissions while your team reviews important declarations.",
  },
];

export default function RoadmapSection() {
  return (
    <ol className={sectionList}>
      {stages.map(({ stage, icon: Icon, title, description }) => (
        <UpdateEntry
          key={stage}
          id={stage.toLowerCase()}
          label={stage}
          icon={<Icon aria-hidden="true" className="size-4 text-blue-700" />}
          title={title}
          description={description}
        />
      ))}
    </ol>
  );
}
