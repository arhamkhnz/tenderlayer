import { z } from "zod";

import { loadSubmissions, submissionSchema } from "./history";
import { loadProfile, profileDetailsSchema } from "./profile";
import { download } from "./submissions-csv";

const backupSchema = z.object({
  format: z.literal("tenderlayer-tracker"),
  version: z.literal(1),
  profile: profileDetailsSchema,
  submissions: submissionSchema.array(),
});

export async function createBackup() {
  const profile = profileDetailsSchema.parse(await loadProfile());
  const { records } = await loadSubmissions();
  const data = { format: "tenderlayer-tracker", version: 1, profile, submissions: records };
  download(new Blob([JSON.stringify(data)], { type: "application/json" }), "tenderlayer-tracker.json");
}

export async function readBackup(file: File) {
  return backupSchema.parse(JSON.parse(await file.text()));
}
