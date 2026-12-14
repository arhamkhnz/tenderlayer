import PageLink from "../_components/shared/page-link";
import ReadingPage from "../_components/shared/reading-page";
import { repositoryUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";

export const metadata = pageMetadata(
  "Documentation",
  "/docs",
  "Install TenderLayer, set up an organization, create a contract and back up your local records.",
);

const sections = [
  {
    id: "installation",
    title: "Installation",
    content: (
      <>
        <p>
          Open <PageLink href="/downloads">Downloads</PageLink> on the computer where you plan to keep your records.
        </p>
        <p>
          <strong>macOS.</strong> Check About This Mac in the Apple menu. Choose Apple Silicon if you see an Apple chip,
          or Intel if you see an Intel processor. Open the DMG and drag TenderLayer into Applications.
        </p>
        <p>
          <strong>Windows.</strong> Download the x64 installer and follow the setup prompts. If you see a security
          warning, verify the file against the <PageLink href={`${repositoryUrl}/releases`}>official release</PageLink>{" "}
          before proceeding.
        </p>
      </>
    ),
  },
  {
    id: "organization",
    title: "Your first organization",
    content: (
      <ol>
        <li>Open TenderLayer and enter an organization name. Try “Sample Services” for your first walkthrough.</li>
        <li>
          Choose <strong>Create organization</strong> to open its dashboard.
        </li>
        <li>
          Open <strong>Departments</strong> and select <strong>New department</strong>. Enter a name and code, such as
          Public Works and PW, then choose <strong>Create department</strong>.
        </li>
      </ol>
    ),
  },
  {
    id: "contracts",
    title: "Contracts",
    content: (
      <>
        <p>A department groups the contracts it awards. You can use the same department for several sites.</p>
        <ol>
          <li>
            Open <strong>Contracts</strong> and choose <strong>New contract</strong>.
          </li>
          <li>Give the work a title, such as “Office maintenance”, and select the department you just created.</li>
          <li>
            Enter the site location and agreement details. Use <strong>Save draft</strong> if you’re still gathering
            information.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "payroll",
    title: "Payroll preview",
    content: (
      <p>
        Open <strong>Payroll</strong> to explore a sample pay run. The amounts come from example records, so changes to
        your contracts won’t update these figures. Keep using your existing system for live payroll.
      </p>
    ),
  },
  {
    id: "backups",
    title: "Backup and restore",
    content: (
      <>
        <p>
          Open <strong>Backup &amp; restore</strong> and select <strong>Export</strong>. Save the file in a protected
          location separate from your computer. It includes every organization and is unencrypted.
        </p>
        <p>
          <strong>Restoring replaces your current records across all organizations.</strong> Export a fresh copy first.
          Under Restore backup, select <strong>Choose file</strong>, check the backup details, then select{" "}
          <strong>Restore and restart</strong>.
        </p>
      </>
    ),
  },
  {
    id: "updates",
    title: "Updates and support",
    content: (
      <>
        <p>
          Use <strong>Check for Updates…</strong> in the application menu. If it’s unavailable, check your connection
          and compare your version with the <PageLink href="/changelog">changelog</PageLink>. You can also download a
          new installer from <PageLink href="/downloads">Downloads</PageLink>.
        </p>
        <p>
          If the problem persists, <PageLink href={`${repositoryUrl}/issues/new`}>report an issue</PageLink> with your
          operating system, app version and steps to reproduce it. Use fictional examples and remove private details
          from screenshots.
        </p>
      </>
    ),
  },
];

export default function DocumentationPage() {
  return (
    <ReadingPage
      label="Documentation"
      title="Getting started with TenderLayer."
      intro="Set up a workspace and try your first contract. TenderLayer is in early alpha, so use test data while you explore."
      sections={sections}
    />
  );
}
