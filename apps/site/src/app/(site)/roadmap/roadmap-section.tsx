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
    title: "Tracking bid submissions",
    description: (
      <>
        We’re planning a standalone browser extension to track bid submissions, starting with{" "}
        <PageLink href="https://gem.gov.in/">GeM</PageLink>. Once GeM confirms a submission, the extension will record
        the reference number and time, counting each bid only once. You’ll be able to see daily, weekly and monthly
        totals and export your history as a CSV.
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
    title: "Bringing team reports together",
    description:
      "We plan to let you import each team member’s CSV into TenderLayer Desktop and see submissions by person and date. After that, we’ll explore optional device pairing and automatic sync. Eventually, you could follow a bid through to its result and turn a win into a draft contract.",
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
