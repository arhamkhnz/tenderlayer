import { changelog as desktop, extension, website as deployments } from "@/release-data.json";

import { repositoryUrl } from "../_lib/github";

const website: ChangelogEntry[] = deployments;
const entries: ChangelogEntry[] = [
  ...website.filter(({ tag }) => tag.startsWith("general-")),
  ...desktop,
  ...extension,
  ...website.filter(({ tag }) => tag.startsWith("site-")),
];
const days = Object.groupBy(entries, (entry) => entry.date);

function releaseDay(date: string) {
  const developer = new Set<string>();
  const sections = (days[date] ?? []).flatMap(({ tag, title, description, groups, base, sha }) => {
    const visible = groups.filter(({ heading }) => heading !== "Maintenance");
    for (const { heading, items } of groups) {
      if (heading !== "Maintenance") continue;
      for (const item of items) developer.add(tag.startsWith("general-") ? item : `${title} — ${item}`);
    }
    if (!visible.length && !tag.startsWith("v") && !tag.startsWith("extension-v")) return [];
    const compareUrl = base ? `${repositoryUrl}/compare/${base}...${tag}` : undefined;
    const sourceUrl = sha ? `${repositoryUrl}/tree/${sha}/apps/extension` : undefined;
    return [{ tag, title, description, groups: visible, compareUrl, sourceUrl }];
  });
  return { date, sections, developer: [...developer] };
}

export const releases = Object.keys(days).sort().reverse().map(releaseDay);
