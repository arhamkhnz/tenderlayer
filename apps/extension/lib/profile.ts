import { storage } from "wxt/utils/storage";
import { z } from "zod";

import { withStorageRetry } from "./storage-retry";

export const profileDetailsSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  organization: z.string().trim().min(1, "Enter your organization name."),
});

const profileSchema = profileDetailsSchema.extend({
  installationId: z.string().min(1),
});

export type ProfileDetails = z.infer<typeof profileDetailsSchema>;
export type Profile = z.infer<typeof profileSchema>;

const profileItem = storage.defineItem<Profile>("local:profile");

export const saveProfileRequest = z.object({
  type: z.literal("tracker:save-profile"),
  details: profileDetailsSchema,
});

export async function loadProfile() {
  const profile = await withStorageRetry(() => profileItem.getValue());
  return profile === null ? null : profileSchema.parse(profile);
}

export async function saveProfile(details: ProfileDetails): Promise<Profile> {
  // Release the form if the background stops responding. It still owns the serialized write.
  let timer: number | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => reject(new Error("Profile save timed out")), 15_000);
  });
  try {
    const response = await Promise.race([
      browser.runtime.sendMessage({ type: "tracker:save-profile", details }),
      timeout,
    ]);
    return profileSchema.parse(response);
  } finally {
    window.clearTimeout(timer);
  }
}

export async function persistProfile(details: ProfileDetails): Promise<Profile> {
  const current = await loadProfile();
  const profile = {
    ...details,
    installationId: current?.installationId ?? crypto.randomUUID(),
  };
  await withStorageRetry(() => profileItem.setValue(profile));
  return profile;
}
