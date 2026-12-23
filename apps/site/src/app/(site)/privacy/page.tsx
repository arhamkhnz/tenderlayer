import PageLink from "../_components/shared/page-link";
import ReadingPage from "../_components/shared/reading-page";
import { pageMetadata } from "../_lib/page-metadata";

export const metadata = pageMetadata(
  "Privacy policy",
  "/privacy",
  "Learn how TenderLayer handles your information and what you can control.",
);

const sections = [
  {
    id: "desktop",
    title: "What the app stores",
    content: (
      <>
        <p>
          You can use TenderLayer offline without an account. The app saves your organizations, departments, contracts
          and employee records in a file called <code>tenderlayer.db</code> in your computer’s application data folder.
        </p>
        <p>
          These records can include names, phone numbers, work locations, wages, tax IDs and bank details. TenderLayer
          also remembers settings like your theme and the last organization you opened.
        </p>
      </>
    ),
  },
  {
    id: "backups",
    title: "Backups and recovery",
    content: (
      <>
        <p>
          Each backup includes all organizations in your TenderLayer database. If you save it in a folder that syncs to
          the cloud, your storage provider may receive a copy.
        </p>
        <p>
          When you <PageLink href="/docs#restore">restore a backup</PageLink>, TenderLayer replaces the records for all
          organizations. It first saves a recovery copy in the <code>backups</code> folder next to the database.
        </p>
        <p>
          <strong>TenderLayer doesn’t encrypt the database or backups.</strong> Anyone who can access these files may be
          able to read them. Limit access to people who need these records.
        </p>
      </>
    ),
  },
  {
    id: "deletion",
    title: "Deleting records",
    content: (
      <>
        <p>
          When you delete a record, TenderLayer hides it in the app. The record can remain in the database and in
          backups you make later. Restoring a backup made before you deleted the record can make it visible again.
        </p>
        <p>
          Uninstalling TenderLayer may leave its data folder behind. To remove all local records, close the app and
          delete the TenderLayer data folder. Check for copies in exported backups, synced folders and device backups
          separately.
        </p>
      </>
    ),
  },
  {
    id: "website",
    title: "When you visit our website",
    content: (
      <>
        <p>
          We use Cloudflare to serve and protect tenderlayer.com. Cloudflare processes your IP address, the page or file
          you request and information your browser sends with the request. See{" "}
          <PageLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</PageLink>.
        </p>
        <p>
          To suggest a download, our website checks your operating system and, when available, your processor type. This
          happens in your browser. You can also <PageLink href="/downloads">choose an installer yourself</PageLink>.
        </p>
        <p>The website doesn’t access your desktop records or set its own advertising or analytics cookies.</p>
      </>
    ),
  },
  {
    id: "updates",
    title: "Downloads and updates",
    content: (
      <>
        <p>
          GitHub hosts our installers and updates. When automatic checks are enabled, TenderLayer contacts GitHub
          shortly after you open the app and about once an hour while it’s running. You can also{" "}
          <PageLink href="/docs#updates">check for updates manually</PageLink>.
        </p>
        <p>
          When you download a file or check for updates, GitHub receives your IP address, the requested address and
          details about your browser or app. These requests don’t include your records or backups. See{" "}
          <PageLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub’s privacy statement
          </PageLink>
          .
        </p>
      </>
    ),
  },
  {
    id: "support",
    title: "Feedback and support",
    content: (
      <>
        <p>
          We use what you share to answer questions and investigate problems. GitHub issues are public. Your username,
          comments and attachments can remain visible after an issue is closed.
        </p>
        <p>
          Remove personal and business details from screenshots and logs before posting. Never attach your database or a
          backup.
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
          To see, correct or delete information an organization keeps about you in TenderLayer, contact that
          organization directly. Only people with access to its records can make those changes.
        </p>
        <p>
          For questions about this policy or information you’ve shared with us, contact{" "}
          <PageLink href="https://x.com/arhamkhnz">Arham Khan on X</PageLink>. Ask for a private way to follow up before
          sharing personal details.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <ReadingPage
      label="Privacy"
      title="Privacy policy"
      intro={
        <>
          TenderLayer saves your business records on your computer. The desktop app doesn’t send us a copy, so we can’t
          view or recover your records for you. If you use TenderLayer – Tracker, see the{" "}
          <PageLink href="/privacy/extension">browser extension privacy policy</PageLink>.
          <time dateTime="2026-12-23" className="mt-4 block font-mono text-xs">
            Last updated 23 December 2026
          </time>
        </>
      }
      sections={sections}
    />
  );
}
