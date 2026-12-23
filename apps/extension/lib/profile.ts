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
  expected: profileSchema.nullable(),
});

export async function loadProfile() {
  const profile = await withStorageRetry(() => profileItem.getValue());
  return profile === null ? null : profileSchema.parse(profile);
}

export function watchProfile(onChange: (profile: Profile) => void) {
  return profileItem.watch((value) => {
    const profile = profileSchema.safeParse(value);
    if (profile.success) onChange(profile.data);
  });
}

export async function saveProfile(details: ProfileDetails, expected: Profile | null): Promise<Profile> {
  // Release the form if the background stops responding. It still owns the serialized write.
  let timer: number | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => reject(new Error("Profile save timed out")), 15_000);
  });
  try {
    const response = await Promise.race([
      browser.runtime.sendMessage({ type: "tracker:save-profile", details, expected }),
      timeout,
    ]);
    if (response === "conflict") throw new ProfileConflict();
    return profileSchema.parse(response);
  } finally {
    window.clearTimeout(timer);
  }
}

export class ProfileConflict extends Error {}

export async function persistProfile(details: ProfileDetails, expected: Profile | null) {
  const current = await loadProfile();
  if (current?.name === details.name && current.organization === details.organization) return current;
  if (
    current?.installationId !== expected?.installationId ||
    current?.name !== expected?.name ||
    current?.organization !== expected?.organization
  )
    return "conflict";
  const profile = {
    ...details,
    installationId: current?.installationId ?? crypto.randomUUID(),
  };
  await withStorageRetry(() => profileItem.setValue(profile));
  return profile;
}
