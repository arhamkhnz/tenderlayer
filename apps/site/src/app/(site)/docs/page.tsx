import PageLink from "../_components/shared/page-link";
import ReadingPage from "../_components/shared/reading-page";
import { repositoryUrl } from "../_lib/github";
import { pageMetadata } from "../_lib/page-metadata";

export const metadata = pageMetadata("Documentation", "/docs", "Learn how to set up and use TenderLayer.");

const sections = [
  {
    id: "installation",
    title: "Install TenderLayer",
    content: (
      <>
        <p>
          <PageLink href="/downloads">Download TenderLayer</PageLink> on the computer where you’ll keep your records.
          You can work offline without an account.
        </p>
        <p>
          On <strong>macOS</strong>, open the DMG file and drag TenderLayer into the Applications folder.
        </p>
        <p>
          On <strong>Windows</strong>, download the x64 installer from our website or our{" "}
          <PageLink href={`${repositoryUrl}/releases`}>official GitHub releases</PageLink>. Run the installer and follow
          the prompts.
        </p>
        <p>
          Already have a backup? Select <strong>Restore backup</strong> at the top right of the welcome screen and{" "}
          <PageLink href="#restore">follow the restore steps</PageLink>. You don’t need to create an organization first.
        </p>
      </>
    ),
  },
  {
    id: "organization",
    title: "Create an organization",
    content: (
      <>
        <p>
          An organization represents your business. On the welcome screen, enter your business name and select{" "}
          <strong>Create organization</strong> to open your dashboard.
        </p>
        <p>
          If you manage more than one business, select the organization name in the sidebar and choose{" "}
          <strong>New organization</strong>. Each organization has its own departments, contracts and employees.
        </p>
      </>
    ),
  },
  {
    id: "departments",
    title: "Add a department",
    content: (
      <>
        <p>
          A department is the office that awards you a contract. For example, if Public Works hires your business to
          maintain its Mumbai office, add <strong>Public Works</strong> as the department.
        </p>
        <ol>
          <li>
            Open <strong>Departments</strong> in the sidebar and select <strong>New department</strong>.
          </li>
          <li>
            Enter <strong>Public Works</strong> as the name. You can also add a short code like <strong>PW</strong>.
          </li>
          <li>
            Select <strong>Create department</strong>.
          </li>
        </ol>
        <p>You can use the same department for every contract it awards, even across different sites.</p>
      </>
    ),
  },
  {
    id: "contracts",
    title: "Save a contract draft",
    content: (
      <>
        <p>
          You can start with just a title. A draft lets you record the work as soon as you win it, even if you’re still
          waiting for the agreement.
        </p>
        <ol>
          <li>
            Open <strong>Contracts</strong> and select <strong>New contract</strong>.
          </li>
          <li>
            Enter <strong>Office maintenance</strong> as the title and choose <strong>Public Works</strong>.
          </li>
          <li>
            Choose the contract source. GeM is selected by default. For State eProcurement, Other portal or Other, you
            can also enter a source name.
          </li>
          <li>
            Set the state to <strong>Maharashtra</strong> and the city to <strong>Mumbai</strong>. You’ll use this
            location when you assign an employee.
          </li>
          <li>
            Leave the status as <strong>Draft</strong> and select <strong>Save draft</strong>.
          </li>
        </ol>
        <p>
          You’ll find Office maintenance in <strong>Contracts</strong>. Search by title, department, source or reference
          number. You can also filter by department, source and status.
        </p>
      </>
    ),
  },
  {
    id: "status",
    title: "Update contract status",
    content: (
      <>
        <p>
          Open the contract and select <strong>Edit contract</strong>. Choose <strong>Scheduled</strong> if the work is
          due to start or <strong>Active</strong> if it’s already underway.
        </p>
        <p>Before you can save any status other than Draft, check these details.</p>
        <ol>
          <li>Confirm the department, state or union territory, and city or town.</li>
          <li>Enter the reference number from your contract, work order or purchase order and the contract value.</li>
          <li>Set the start date, duration and number of employees required.</li>
        </ol>
        <p>
          Select <strong>Save changes</strong>. If you don’t have a reference number yet, keep the contract in Draft.
          You can still assign employees to it.
        </p>
      </>
    ),
  },
  {
    id: "employees",
    title: "Add an employee",
    content: (
      <>
        <p>
          Open <strong>Employees</strong> and select <strong>New employee</strong>. Bank and tax details are optional.
        </p>
        <ol>
          <li>Enter a name and phone number.</li>
          <li>
            Under <strong>Contract</strong>, select <strong>Office maintenance</strong>. Leave{" "}
            <strong>Use contract location</strong> selected to use the Mumbai site.
          </li>
          <li>Enter a job title, the date the employee joined your company and a monthly wage greater than zero.</li>
          <li>
            Check the employment type and status, then select <strong>Create employee</strong>.
          </li>
        </ol>
        <p>
          If the employee works somewhere else, clear <strong>Use contract location</strong> and enter their work state
          and city. If the option is unavailable, check that the contract has both a state and a city.
        </p>
        <p>
          You can also select <strong>No contract</strong>. When you know where the employee will work, open the
          employee’s row menu, select <strong>Edit</strong> and add the assignment.
        </p>
      </>
    ),
  },
  {
    id: "assignments",
    title: "Find staff by site",
    content: (
      <>
        <p>
          To see who’s assigned to the Mumbai office, open <strong>Employees</strong>. Choose{" "}
          <strong>Office maintenance</strong> from <strong>All contracts</strong>. The employee you added should appear
          with the contract title and location.
        </p>
        <p>
          To see everyone working in Mumbai across contracts, switch back to <strong>All contracts</strong> and choose{" "}
          <strong>Mumbai</strong> under <strong>All locations</strong>.
        </p>
        <p>
          <strong>Missing a contract?</strong> The employee filter only lists contracts with assigned employees. Check
          the organization in the sidebar, then open <strong>Contracts</strong> to see the full list.
        </p>
      </>
    ),
  },
  {
    id: "backups",
    title: "Export a backup",
    content: (
      <>
        <p>
          TenderLayer keeps your records on this computer. Export a backup before moving to another computer or
          restoring an older copy. Each file includes <strong>all organizations</strong>, even if only one is open.
        </p>
        <ol>
          <li>
            On the dashboard, select <strong>User profile</strong> in the top right, then{" "}
            <strong>Backup &amp; restore</strong>.
          </li>
          <li>
            Select <strong>Export</strong>. Save the <code>.tenderlayer-backup</code> file outside the app’s data
            folder.
          </li>
          <li>
            When you see <strong>Backup saved</strong>, select <strong>Show in folder</strong> to find the file.
          </li>
        </ol>
        <p>
          Backups are unencrypted. Keep a copy on a separate, protected drive. If you’re moving computers, keep the
          original until you’ve checked the records on the new computer.
        </p>
      </>
    ),
  },
  {
    id: "restore",
    title: "Restore a backup",
    content: (
      <>
        <p>
          <strong>Restoring replaces all organizations and records on this installation.</strong> TenderLayer doesn’t
          merge records. If you already have data here, save your work and{" "}
          <PageLink href="#backups">export a fresh backup</PageLink> first.
        </p>
        <ol>
          <li>
            On the welcome screen, select <strong>Restore backup</strong> in the top right. You can restore without
            creating an organization. From the dashboard, open <strong>User profile</strong>, select{" "}
            <strong>Backup &amp; restore</strong> and then <strong>Choose file</strong>.
          </li>
          <li>
            In the file picker, open your <code>.tenderlayer-backup</code> file.{" "}
            <strong>Choosing a file alone doesn’t change your data.</strong>
          </li>
          <li>
            While <strong>Checking backup</strong> is displayed, TenderLayer automatically checks the file’s integrity
            and compatibility. Keep the app open.
          </li>
          <li>
            In the <strong>Restore backup?</strong> dialog, check the file name and creation date and review the
            replacement warning. Select <strong>Cancel</strong> to stop or <strong>Restore and restart</strong> to
            confirm.
          </li>
          <li>
            TenderLayer saves a recovery copy of your current data, then restarts and restores the backup. When you see{" "}
            <strong>Backup restored</strong>, check your organizations and contracts.
          </li>
        </ol>
        <p>
          <strong>Restored the wrong file?</strong> Select <strong>Show recovery copy</strong> in the{" "}
          <strong>Backup restored</strong> dialog. Repeat the restore steps with that file to get your previous records
          back.
        </p>
        <p>
          If the backup needs a newer version of TenderLayer, <PageLink href="#updates">update the app</PageLink> and
          choose the file again.
        </p>
      </>
    ),
  },
  {
    id: "updates",
    title: "Check for updates",
    content: (
      <>
        <p>
          Connect to the internet and open <strong>User profile</strong> on the dashboard. Select{" "}
          <strong>Check for updates…</strong>, then <strong>Download update</strong> if a new version is available. Save
          your work before selecting <strong>Install now</strong>. Choose <strong>Remind later</strong> to keep working.
        </p>
        <p>
          If the option is unavailable, get the latest installer from <PageLink href="/downloads">Downloads</PageLink>.
          The <PageLink href="/changelog">changelog</PageLink> lists what changed in each release.
        </p>
      </>
    ),
  },
  {
    id: "support",
    title: "Get help",
    content: (
      <p>
        If something isn’t working, <PageLink href={`${repositoryUrl}/issues/new`}>open a GitHub issue</PageLink>.
        Include your operating system, TenderLayer version, what you tried and what happened. Issues are public. Remove
        sensitive details from screenshots and logs. Never attach your database or backups.
      </p>
    ),
  },
];

export default function DocumentationPage() {
  return (
    <ReadingPage
      label="Documentation"
      title="Getting started with TenderLayer"
      intro="Set up your business, add a contract and see who’s working at each site."
      sections={sections}
    />
  );
}
