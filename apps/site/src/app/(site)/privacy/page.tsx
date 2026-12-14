import PageLink from "../_components/shared/page-link";
import ReadingPage from "../_components/shared/reading-page";
import { pageMetadata } from "../_lib/page-metadata";

export const metadata = pageMetadata(
  "Privacy policy",
  "/privacy",
  "How the TenderLayer desktop app and website handle local records, backups, updates and support requests.",
);

const sections = [
  {
    id: "desktop",
    title: "Desktop records",
    content: (
      <p>
        TenderLayer stores the records you save in a SQLite database on your computer. You can work offline without
        creating an online account. The desktop app doesn’t send your business records to a TenderLayer server. Anyone
        with access to the database file may be able to read it.
      </p>
    ),
  },
  {
    id: "backups",
    title: "Backups and deletion",
    content: (
      <>
        <p>
          A backup contains all your organizations in one unencrypted file. You choose where to save it. If you use a
          synced folder, your storage provider may receive a copy. Restoring a backup also creates a local recovery copy
          of the previous data.
        </p>
        <p>
          Local files remain on your device until removed. Uninstalling the app may leave its data folder behind. If you
          want to remove all copies, remember to check exported backups, recovery files and synced folders too.
        </p>
      </>
    ),
  },
  {
    id: "updates",
    title: "Updates and downloads",
    content: (
      <p>
        Installed builds with updates enabled check GitHub after startup and periodically while running. You can also
        start a check manually. GitHub receives network details such as your IP address and request headers when you
        check for updates or download an installer. These requests don’t include your contracts or employee records. See
        the{" "}
        <PageLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
          GitHub Privacy Statement
        </PageLink>
        .
      </p>
    ),
  },
  {
    id: "website",
    title: "Website visits",
    content: (
      <>
        <p>
          Cloudflare serves this site and processes request information such as your IP address, browser headers and
          requested page to deliver and protect the site. See{" "}
          <PageLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</PageLink> for its data
          practices.
        </p>
        <p>
          We use browser and device information to suggest a compatible installer. The dashboard preview uses sample
          data. Its sidebar component can set a <code>sidebar_state</code> preference cookie for seven days. You can
          clear it in your browser settings.
        </p>
      </>
    ),
  },
  {
    id: "support",
    title: "Feedback and contact",
    content: (
      <>
        <p>
          GitHub issues are public. Your profile, comments and attachments may be visible to anyone. Please leave out
          employee details, contracts, backups and other confidential information.
        </p>
        <p>
          For a privacy question, contact <PageLink href="https://x.com/arhamkhnz">Arham Khan on X</PageLink>. Ask for a
          private way to follow up before sharing any personal information.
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
          How TenderLayer handles your information on the desktop and the web.
          <br />
          <time dateTime="2026-12-14" className="mt-4 block font-mono text-xs">
            Last updated 14 December 2026
          </time>
        </>
      }
      sections={sections}
    />
  );
}
