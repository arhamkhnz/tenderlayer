import { storage } from "wxt/utils/storage";
import { z } from "zod";

import { gemReference, getGemPage, verificationWindowMs } from "./gem";
import { mergeSubmissions } from "./history";
import { loadProfile, type Profile } from "./profile";
import { withStorageRetry } from "./storage-retry";

const clockTolerance = 60_000;

const attemptPrefix = "gem-attempt-";

export async function cleanExpiredAttempts() {
  const items = await browser.storage.session.get(null);
  const now = Date.now();
  const expired: string[] = [];
  for (const [key, value] of Object.entries(items)) {
    if (!key.startsWith(attemptPrefix)) continue;
    const age = now - (value as Attempt).startedAt;
    if (age >= verificationWindowMs || age < -clockTolerance) expired.push(key);
    if (expired.length === 100) break;
  }
  if (expired.length) await browser.storage.session.remove(expired);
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
  const pending = storage.defineItem<Attempt>(`session:${attemptPrefix}${tabId}-${page.bidId}`);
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

  await mergeSubmissions([
    { ...attempt.profile, referenceNumber, bidId: page.bidId, submittedAt: new Date(submittedAt).toISOString() },
  ]);
  // The record is durable even if removing the temporary attempt fails.
  await pending.removeValue().catch(() => undefined);
  return true;
}
