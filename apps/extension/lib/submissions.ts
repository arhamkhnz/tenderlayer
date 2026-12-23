import { storage } from "wxt/utils/storage";
import { z } from "zod";

import { gemReference, getGemPage, verificationWindowMs } from "./gem";
import { loadProfile, type Profile } from "./profile";
import { withStorageRetry } from "./storage-retry";

const clockTolerance = 60_000;

const submissionsSchema = z.array(
  z.object({
    referenceNumber: z.string().trim().min(1),
    submittedAt: z.iso.datetime({ offset: true }),
    bidId: z.string().optional(),
    name: z.string().optional(),
    organization: z.string().optional(),
    installationId: z.string().optional(),
  }),
);

export type Submission = z.infer<typeof submissionsSchema>[number];

const submissions = storage.defineItem<Submission[]>("local:submissions", { fallback: [] });

export async function loadSubmissions() {
  return submissionsSchema.parse(await withStorageRetry(() => submissions.getValue()));
}

export function watchSubmissions(onChange: () => void) {
  return submissions.watch(onChange);
}

export const gemRequest = z.discriminatedUnion("type", [
  z.object({ type: z.literal("gem:started"), referenceNumber: z.string().regex(gemReference) }),
  z.object({
    type: z.literal("gem:confirmed"),
    referenceNumber: z.string().regex(gemReference),
    submittedAt: z.iso.datetime({ offset: true }),
  }),
]);

type Attempt = { referenceNumber: string; startedAt: number; profile: Profile };

export async function handleGemRequest(
  url: string,
  tabId: number,
  request: z.infer<typeof gemRequest>,
  receivedAt: number,
) {
  const page = getGemPage(url);
  if (!page) return false;
  const pending = storage.defineItem<Attempt>(`session:gem-attempt-${tabId}-${page.bidId}`);
  const { referenceNumber } = request;
  if (request.type === "gem:started") {
    if (page.view !== "sellerVerify") return false;
    const profile = await loadProfile();
    if (!profile) return false;
    await withStorageRetry(() => pending.setValue({ referenceNumber, startedAt: receivedAt, profile }));
    return true;
  }

  const attempt = await withStorageRetry(() => pending.getValue());
  if (!attempt) return false;
  const age = receivedAt - attempt.startedAt;
  if (age < -clockTolerance || age >= verificationWindowMs) {
    await withStorageRetry(() => pending.removeValue());
    return false;
  }
  if (attempt.referenceNumber !== referenceNumber) return false;
  const submittedAt = Date.parse(request.submittedAt);
  // Only tolerate clock differences between GeM and this device, never extend the attempt lifetime.
  if (
    !Number.isFinite(submittedAt) ||
    submittedAt < attempt.startedAt - clockTolerance ||
    submittedAt > receivedAt + clockTolerance
  ) {
    return false;
  }

  const records = await loadSubmissions();
  const organization = attempt.profile.organization.toLowerCase();
  const duplicate = records.some(
    (record) =>
      record.referenceNumber === referenceNumber &&
      (!record.organization || record.organization.toLowerCase() === organization),
  );
  if (!duplicate) {
    const updated = [
      ...records,
      { ...attempt.profile, referenceNumber, bidId: page.bidId, submittedAt: new Date(submittedAt).toISOString() },
    ];
    await withStorageRetry(() => submissions.setValue(updated));
  }
  await withStorageRetry(() => pending.removeValue());
  return true;
}
