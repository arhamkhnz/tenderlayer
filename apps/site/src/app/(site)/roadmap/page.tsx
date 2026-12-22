import PageLink from "../_components/shared/page-link";
import SectionPage from "../_components/shared/section-page";
import { repositoryUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";
import RoadmapSection from "./roadmap-section";

export const metadata = pageMetadata(
  "Roadmap",
  "/roadmap",
  "Follow TenderLayer’s plans for awarded contracts, bid submissions, upcoming bids and more.",
);

export default function RoadmapPage() {
  return (
    <SectionPage
      title="What we’re building."
      intro="We’re starting with the work that follows a tender win. Your feedback on the alpha helps us decide what comes next."
      sidebar={<PageLink href={`${repositoryUrl}/issues/new`}>Suggest a feature</PageLink>}
    >
      <RoadmapSection />
    </SectionPage>
  );
}
