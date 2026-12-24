import { changelog, project } from "@/release-data.json";

import { repositoryUrl } from "../_lib/github";

const order = ["general", "desktop", "extension", "site"];
const entries = [...changelog.map((entry) => ({ ...entry, area: "desktop" })), ...project];

function parseNotes({ tag, body }: (typeof changelog)[number]) {
  const [notes, comparison] = body
    .replaceAll("\r\n", "\n")
    .trim()
    .split(/^\*\*Full Changelog\*\*:\s*/m, 2);
  const compareUrl =
    comparison?.startsWith(`${repositoryUrl}/compare/`) && comparison.endsWith(`...${tag}`) ? comparison : undefined;
  const [intro, ...sections] = notes.split(/^## (?=What's new$|Fixes$|Performance$|Improvements$|Maintenance$)/m);
  const groups = sections.flatMap((section) => {
    const [heading, ...lines] = section.split("\n");
    const items = lines.filter((line) => line.startsWith("- ")).map((line) => line.slice(2));
    return items.length ? [{ heading, items }] : [];
  });
  const description = (groups.length ? intro : notes)
    .trim()
    .split(/\n\s*\n/)
    .find((paragraph) => !/^#{1,6}\s+[^\n]+$/.test(paragraph))
    ?.replace(/^#{1,6}\s+|\*\*/gm, "")
    .trim();

  return { description, groups, compareUrl };
}

type Section = ReturnType<typeof parseNotes> & { tag: string; title: string; area: string; sourceUrl?: string };
type Day = { date: string; sections: Section[]; developer: string[] };
const days = new Map<string, Day>();

for (const entry of entries) {
  const { date, tag, name, area } = entry;
  const day: Day = days.get(date) ?? { date, sections: [], developer: [] };
  days.set(date, day);
  const { description, groups, compareUrl } =
    "body" in entry ? parseNotes(entry) : { groups: entry.groups, description: undefined, compareUrl: undefined };
  const desktop = area === "desktop" && tag.startsWith("v");
  const title = desktop ? `Desktop · ${tag}` : name;
  const versioned = desktop || tag.startsWith("extension-v");
  let section = day.sections.find((item) => item.title === title);
  if (!section) {
    const sourceUrl =
      area === "extension" && "sha" in entry && entry.sha
        ? `${repositoryUrl}/tree/${entry.sha}/apps/extension`
        : undefined;
    section = { tag, title, area, sourceUrl, description, compareUrl, groups: [] };
    day.sections.push(section);
  }
  for (const group of groups) {
    if (group.heading === "Maintenance") {
      for (const item of group.items) {
        const label = area === "general" ? item : `${title} — ${item}`;
        if (!day.developer.includes(label)) day.developer.push(label);
      }
      continue;
    }
    const existing = section.groups.find((item) => item.heading === group.heading);
    if (existing) existing.items = [...new Set([...existing.items, ...group.items])];
    else section.groups.push(group);
  }
  if (!versioned && !description && !section.groups.length) {
    day.sections = day.sections.filter((item) => item !== section);
  }
}

export const releases = [...days.values()].sort((a, b) => b.date.localeCompare(a.date));
for (const day of releases) {
  day.sections.sort((a, b) => order.indexOf(a.area) - order.indexOf(b.area));
}
