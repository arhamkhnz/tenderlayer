import { changelog } from "@/release-data.json";

import { repositoryUrl } from "../_lib/github";

export const releases = changelog.map(({ tag, date, name, body }) => {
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

  return { tag, date, title: name.trim() || tag, description, groups, compareUrl };
});
