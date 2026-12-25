// Editors load the project before npm generates the release snapshot.
declare module "@/release-data.json" {
  export const limits: { releases: number; days: number };
  export const buildDate: string;
  export const changelog: ChangelogEntry[];
  export const extension: ChangelogEntry[];
  export const website: ChangelogEntry[];
  export const stars: number;
  export const release: {
    tag: string;
    version: string;
    date: string;
    urls: { apple: string; intel: string; windows: string };
  };
}

interface ChangelogEntry {
  tag: string;
  date: string;
  title: string;
  description?: string;
  base?: string;
  sha?: string;
  groups: { heading: string; items: string[] }[];
}
