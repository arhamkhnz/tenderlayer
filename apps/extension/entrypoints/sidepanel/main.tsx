import { createRoot } from "react-dom/client";

import { RecordingWarning } from "./recording-warning";
import { Tracker } from "./tracker";

import "./style.css";

const darkMode = window.matchMedia("(prefers-color-scheme: dark)");
function syncTheme() {
  document.documentElement.classList.toggle("dark", darkMode.matches);
}

syncTheme();
darkMode.addEventListener("change", syncTheme);
if (import.meta.hot) {
  import.meta.hot.dispose(() => darkMode.removeEventListener("change", syncTheme));
}

createRoot(document.getElementById("tracker-side-panel")!).render(
  <>
    <RecordingWarning />
    <Tracker />
  </>,
);
