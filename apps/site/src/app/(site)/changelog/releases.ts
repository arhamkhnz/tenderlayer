import { repositoryUrl } from "../_lib/github";

type Release = {
  tag: string;
  date: string;
  title: string;
  description: string;
};

// These releases only have installer notes on GitHub. Keep their summaries available offline too.
const highlights: Release[] = [
  {
    tag: "v0.1.0-alpha.17",
    date: "2026-12-08",
    title: "Release maintenance",
    description: "Updated project dependencies and added a manual workflow for publishing desktop builds.",
  },
  {
    tag: "v0.1.0-alpha.16",
    date: "2026-12-07",
    title: "A second chance to save",
    description:
      "TenderLayer now asks before discarding unsaved form changes. This release also improves date selection and the feedback you get when checking for updates.",
  },
  {
    tag: "v0.1.0-alpha.14",
    date: "2026-12-07",
    title: "Backup and restore",
    description:
      "Export all your organizations to a single file. Review a backup before restoring it and keep a recovery copy of the data it replaces.",
  },
  {
    tag: "v0.1.0-alpha.13",
    date: "2026-12-06",
    title: "Desktop update dialog",
    description: "Refined the dialog that shows when a new desktop version is available.",
  },
  {
    tag: "v0.1.0-alpha.11",
    date: "2026-12-06",
    title: "Check for updates from the menu",
    description: "You can now check for a new version directly from the application menu.",
  },
];

type GitHubRelease = {
  tag_name: string;
  draft: boolean;
  published_at: string;
  name: string | null;
  body: string | null;
};

export const archiveUrl = `${repositoryUrl}/releases`;

export async function getReleases() {
  try {
    const response = await fetch("https://api.github.com/repos/arhamkhnz/tenderlayer/releases?per_page=10", {
      headers: { "User-Agent": "TenderLayer-site" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return highlights;

    const data: GitHubRelease[] = await response.json();
    const releases = data
      .filter((item) => !item.draft && item.tag_name && Number.isFinite(Date.parse(item.published_at)))
      .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
      .slice(0, 5)
      .map(({ tag_name: tag, published_at, name, body }) => {
        const summary = highlights.find((entry) => entry.tag === tag);
        const note = body
          ?.split(/\r?\n\s*\r?\n/)[0]
          ?.replace(/^#+\s*|\*\*/gm, "")
          .trim();
        return {
          tag,
          date: published_at.slice(0, 10),
          title: summary?.title ?? (name && !name.includes(tag) ? name : "Desktop release"),
          description: summary?.description ?? (note || "See the release on GitHub for details and installers."),
        };
      });
    // Keep featured release links available as new versions enter the feed.
    const published = new Set(releases.map(({ tag }) => tag));
    return [...releases, ...highlights.filter(({ tag }) => !published.has(tag))].sort((a, b) =>
      b.date.localeCompare(a.date),
    );
  } catch {
    return highlights;
  }
}
