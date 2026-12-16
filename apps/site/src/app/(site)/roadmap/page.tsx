import PageLink from "../_components/shared/page-link";
import SectionPage from "../_components/shared/section-page";
import { repositoryUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";
import RoadmapSection from "./roadmap-section";

export const metadata = pageMetadata(
  "Roadmap",
  "/roadmap",
  "Follow TenderLayer’s plans for awarded contracts, upcoming bids and collaboration.",
);

export default function RoadmapPage() {
  return (
    <SectionPage
      title={
        <>
          What we’re <span className="text-neutral-500">building.</span>
        </>
      }
      intro="We’re starting with the work that follows a tender win. Your feedback on the alpha helps us decide what comes next."
      sidebar={<PageLink href={`${repositoryUrl}/issues/new`}>Suggest a feature</PageLink>}
    >
      <RoadmapSection />
    </SectionPage>
  );
}
