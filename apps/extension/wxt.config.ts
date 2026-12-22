/// <reference types="@wxt-dev/auto-icons" />

import { defineConfig } from "wxt";

import { generateIcon } from "./scripts/generate-icon";

export default defineConfig({
  manifest: ({ browser }) => ({
    name: "TenderLayer - Tracker",
    short_name: "TL Tracker",
    homepage_url: "https://tenderlayer.com/",
    ...(browser === "firefox" && {
      developer: { name: "Arham Khan" },
      browser_specific_settings: {
        gecko: {
          id: "tracker@tenderlayer.com",
          data_collection_permissions: { required: ["none"] },
        },
      },
    }),
  }),
  modules: ["@wxt-dev/module-react", "@wxt-dev/auto-icons"],
  autoIcons: {
    baseIconPath: generateIcon(),
    sizes: [16, 32, 48, 96, 128],
    developmentIndicator: "overlay",
  },
});
