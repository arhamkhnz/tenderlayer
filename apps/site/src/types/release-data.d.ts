// Editors load the project before npm generates the release snapshot.
declare module "@/release-data.json" {
  export const buildDate: string;
  export const stars: number;
  export const release: {
    tag: string;
    version: string;
    date: string;
    urls: { apple: string; intel: string; windows: string };
  };
  export const changelog: {
    tag: string;
    date: string;
    name: string;
    body: string;
  }[];
}
