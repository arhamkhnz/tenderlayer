import type { ReactNode } from "react";

import TrackerInstall from "./tracker-install";
import { ExportPreview, ProfilePreview, SubmissionsPreview } from "./tracker-preview";

type TrackerCardProps = {
  artwork: string;
  title: string;
  description: string;
  children: ReactNode;
};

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
          <SubmissionsPreview />
        </TrackerCard>
        <TrackerCard
          artwork="/images/product/tracker-export.webp"
          title="Export your history"
          description="Download all your bids as a CSV to share with your team."
        >
          <ExportPreview />
        </TrackerCard>
      </div>
    </section>
  );
}
