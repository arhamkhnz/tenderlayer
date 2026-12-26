import { Circle, CircleDashed, CircleProgressHalf } from "@keyline-icons/react";

import PageLink from "../_components/shared/page-link";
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
    id: "gem-tracker",
    stage: "Next",
    icon: Circle,
    title: "Tracking bids across portals",
    description: (
      <>
        <PageLink href="/#tracker">TenderLayer Tracker</PageLink> records the bids you submit on GeM. We plan to support
        more procurement portals so you can review all your submissions in one place and see how many bids you submitted
        each week or month.
      </>
    ),
  },
  {
    stage: "Next",
    icon: Circle,
    title: "Preparing the next bid",
    description:
      "We plan to bring eligibility checks, required documents and deadlines together for each bid. You’ll be able to look back at what you submitted and how it turned out.",
  },
  {
    id: "team-reports",
    stage: "Later",
    icon: CircleDashed,
    title: "Reviewing your team’s submissions",
    description:
      "We plan to let you import Tracker CSVs into TenderLayer Desktop to see who submitted each bid and when. Later, we’ll explore optional sync, tracking results and turning winning bids into draft contracts.",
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
    <ol className="max-w-[66ch] divide-y border-b">
      {stages.map(({ stage, id = stage.toLowerCase(), icon: Icon, title, description }) => (
        <UpdateEntry
          key={id}
          id={id}
          label={stage}
          icon={<Icon aria-hidden="true" className="size-4 text-blue-700" />}
          title={title}
          description={description}
        />
      ))}
    </ol>
  );
}
