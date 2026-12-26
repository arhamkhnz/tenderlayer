import type { ReactNode } from "react";

import { buildTime } from "@/lib/build-date";

import TrackerInstall from "./tracker-install";
import { ExportPreview, ProfilePreview, SubmissionsPreview } from "./tracker-preview";

type TrackerCardProps = {
  artwork: string;
  title: string;
  description: string;
  children: ReactNode;
};

const dateLabel = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const days = [
  [
    ["0000002", "3:12 PM"],
    ["0000001", "10:05 AM"],
  ],
  [
    ["0000005", "4:32 PM"],
    ["0000004", "1:15 PM"],
    ["0000003", "11:48 AM"],
  ],
  [
    ["0000009", "4:32 PM"],
    ["0000008", "2:15 PM"],
    ["0000007", "11:48 AM"],
    ["0000006", "9:24 AM"],
  ],
].map((bids, index, all) => {
  const date = new Date(buildTime);
  date.setUTCDate(date.getUTCDate() - (all.length - 1 - index));
  return {
    day: dateLabel.format(date),
    bids: bids.map(([id, time]) => ({ reference: `GEM/${date.getUTCFullYear()}/B/${id}`, time })),
  };
});

function TrackerCard({ artwork, title, description, children }: TrackerCardProps) {
  return (
    <article className="group min-w-0">
      <div
        className="grid min-h-84 place-items-center rounded-sm bg-neutral-800 bg-cover bg-center px-[5%] py-8 group-first:bg-left group-last:bg-right"
        style={{ backgroundImage: `url(${artwork})` }}
      >
        <div className="@container w-full max-w-84 overflow-hidden rounded-2xl border border-black/10 bg-background text-sm shadow-[0_4px_16px_rgb(0_0_0/0.05)]">
          {children}
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-lg leading-snug tracking-tight">{title}</h3>
        <p className="mt-1 text-base text-pretty text-neutral-500">{description}</p>
      </div>
    </article>
  );
}

export default function TrackerSection() {
  return (
    <section id="tracker" aria-labelledby="tracker-title" className="scroll-mt-28 md:scroll-mt-36">
      <h2 id="tracker-title" className="home-heading">
        TenderLayer Tracker
      </h2>
      <p className="mt-5 mb-6 max-w-2xl text-xl leading-snug tracking-tight text-pretty text-neutral-500 xl:text-[1.375rem]">
        A Chrome extension that tracks successful bid submissions across procurement portals, starting with GeM.
      </p>
      <TrackerInstall />
      <div className="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-6">
        <TrackerCard
          artwork="/images/product/tracker.webp"
          title="Create your profile"
          description="Add your name and organization once for all your reports."
        >
          <ProfilePreview />
        </TrackerCard>
        <TrackerCard
          artwork="/images/product/tracker-submissions.webp"
          title="Review submissions"
          description="Pick a date to see how many bids you submitted and when."
        >
          <SubmissionsPreview days={days} />
        </TrackerCard>
        <TrackerCard
          artwork="/images/product/tracker-export.webp"
          title="Export your history"
          description="Download all your bids as a CSV to share with your team."
        >
          <ExportPreview references={days[days.length - 1]!.bids.map(({ reference }) => reference)} />
        </TrackerCard>
      </div>
    </section>
  );
}
