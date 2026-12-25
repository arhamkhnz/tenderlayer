// Editors load the project before npm generates the release snapshot.
declare module "@/release-data.json" {
  export const buildDate: string;
  export const changelog: ChangelogEntry[];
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
  url?: string;
  groups: { heading: string; items: string[] }[];
}
