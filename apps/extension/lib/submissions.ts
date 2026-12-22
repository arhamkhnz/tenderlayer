import { storage } from "wxt/utils/storage";
import { z } from "zod";

const submissionsSchema = z.array(
  z.object({
    referenceNumber: z.string().trim().min(1),
    submittedAt: z.iso.datetime({ offset: true }),
  }),
);

export type Submission = z.infer<typeof submissionsSchema>[number];

export async function loadSubmissions() {
  const records = await storage.getItem("local:submissions");
  return submissionsSchema.parse(records ?? []);
}
