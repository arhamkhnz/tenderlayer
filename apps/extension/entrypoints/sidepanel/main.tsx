import { createRoot } from "react-dom/client";

import { RecordingWarning } from "./recording-warning";
import { Tracker } from "./tracker";

import "./style.css";

createRoot(document.getElementById("tracker-side-panel")!).render(
  <>
    <RecordingWarning />
    <Tracker />
  </>,
);
