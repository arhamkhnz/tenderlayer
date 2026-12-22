/// <reference types="@wxt-dev/auto-icons" />

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "wxt";

import { generateIcon } from "./scripts/generate-icon";

const name = "TenderLayer - Tracker";
const iconSizes = [16, 20, 24, 32, 48, 96, 128];
const toolbarIcons = Object.fromEntries(iconSizes.map((size) => [size, `icons/${size}.png`]));

export default defineConfig({
  manifest: ({ browser, manifestVersion }) => ({
    name,
    short_name: "TL Tracker",
    homepage_url: "https://tenderlayer.com/",
    permissions: ["storage", "activeTab", ...(manifestVersion === 3 ? (["scripting"] as const) : [])],
    action: {
      default_icon: toolbarIcons,
      default_title: name,
    },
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
  vite: () => ({ plugins: [tailwindcss()] }),
  autoIcons: {
    baseIconPath: generateIcon(),
    sizes: iconSizes,
    developmentIndicator: "overlay",
  },
});
