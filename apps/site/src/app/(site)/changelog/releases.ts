import { changelog } from "@/release-data.json";

export const releases = changelog.map(({ tag, date, name, body }) => {
  const description = body
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .find((paragraph) => !/^#{1,6}\s+[^\r\n]+$/.test(paragraph) && !/^\*\*Full Changelog\*\*:/.test(paragraph))
    ?.replace(/^#{1,6}\s+|\*\*/gm, "")
    .trim();

  return { tag, date, title: name.trim() || tag, description };
});
