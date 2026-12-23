import PageLink from "../../_components/shared/page-link";
import ReadingPage from "../../_components/shared/reading-page";
import { pageMetadata } from "../../_lib/page-metadata";

export const metadata = pageMetadata(
  "Tracker privacy policy",
  "/privacy/extension",
  "Learn what the TenderLayer – Tracker browser extension reads on GeM, what it saves in your browser and how to remove your records.",
);

const sections = [
  {
    id: "profile",
    title: "Your profile",
    content: (
      <>
        <p>
          When you set up Tracker, it saves your name and organization in your browser profile. It also creates a random
          ID for this installation of the extension.
        </p>
        <p>
          Tracker saves these details with each confirmed submission. If you edit your profile, earlier submissions keep
          the name and organization you used at the time.
        </p>
      </>
    ),
  },
  {
    id: "access",
    title: "What Tracker reads on GeM",
    content: (
      <>
        <p>
          Tracker runs automatically on seller verification and bid details pages on{" "}
          <PageLink href="https://gem.gov.in/">GeM</PageLink>. It reads the bid ID from the page address and the bid
          reference number from the page.
        </p>
        <p>
          When you click a bid verification button, Tracker checks for a matching confirmation. It reads the
          participation status and submission time shown by GeM. It doesn’t read your passwords or one-time codes.
        </p>
        <p>
          Clicking the extension icon opens Tracker in your browser’s side panel. Opening the dashboard doesn’t give
          Tracker access to the current page. Tracker doesn’t keep a history of the pages you visit.
        </p>
      </>
    ),
  },
  {
    id: "submissions",
    title: "How submissions are recorded",
    content: (
      <>
        <p>
          Once you’ve set up your profile, Tracker temporarily saves the bid reference, the time you clicked and your
          profile details in browser session storage. It uses the tab ID and bid ID to match a confirmation in the same
          tab within 30 minutes. Tracker periodically removes expired attempts from session storage.
        </p>
        <p>
          When GeM confirms a matching submission, Tracker saves the bid ID, reference number and submission time with
          your profile details in IndexedDB in your browser. It uses these records to show your daily counts and
          submission history.
        </p>
        <p>
          If Tracker has trouble recording a bid, it saves the affected bid reference locally to show a warning until
          you dismiss it. If local storage is unavailable, Tracker tries to keep the warning for this session.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Sharing and exports",
    content: (
      <>
        <p>
          Tracker doesn’t send your profile or submission history to us, your organization or any other service. We
          don’t sell your data or use it for advertising, analytics or credit decisions.
        </p>
        <p>
          When you export your history, Tracker creates a CSV file with bid references, bid IDs, submission times in
          UTC, names and organizations. The file doesn’t include the installation ID.
        </p>
        <p>
          A JSON backup includes your profile and submission history, including any installation IDs saved with
          submissions. When you restore a backup, Tracker keeps your existing records and skips duplicates.
        </p>
        <p>
          <strong>Tracker doesn’t encrypt exports or backups.</strong> Anyone with access to a file can read it. If you
          save it in a folder that syncs to the cloud, your storage provider may receive a copy.
        </p>
      </>
    ),
  },
  {
    id: "deletion",
    title: "Removing your records",
    content: (
      <>
        <p>
          Tracker keeps your profile and submission history in local extension storage across browser restarts. Anyone
          who can open Tracker in your browser profile can view these records.
        </p>
        <p>
          To remove these records in Chrome, uninstall the extension from that browser profile. Delete CSV files, JSON
          backups and copies you’ve shared or backed up separately. Removing Tracker doesn’t change your bids on GeM.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Privacy questions",
    content: (
      <>
        <p>
          For questions about this policy, contact <PageLink href="https://x.com/arhamkhnz">Arham Khan on X</PageLink>.
          Ask for a private way to follow up before sharing personal details.
        </p>
        <p>
          For the desktop app and website, see the <PageLink href="/privacy">TenderLayer privacy policy</PageLink>.
        </p>
      </>
    ),
  },
];

export default function ExtensionPrivacyPage() {
  return (
    <ReadingPage
      label="Privacy"
      title="Tracker privacy policy"
      intro={
        <>
          TenderLayer – Tracker is a browser extension that records successful bid submissions on GeM. Your profile and
          submission history stay in your browser unless you export them. We can’t view or recover your records for you.
          <time dateTime="2026-12-24" className="mt-4 block font-mono text-xs">
            Last updated 24 December 2026
          </time>
        </>
      }
      sections={sections}
    />
  );
}
