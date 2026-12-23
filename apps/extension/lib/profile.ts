import { storage } from "wxt/utils/storage";
import { z } from "zod";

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
  const profile = await profileItem.getValue();
  return profile === null ? null : profileSchema.parse(profile);
}

export async function saveProfile(details: ProfileDetails): Promise<Profile> {
  const response = await browser.runtime.sendMessage({ type: "tracker:save-profile", details });
  return profileSchema.parse(response);
}

export async function persistProfile(details: ProfileDetails): Promise<Profile> {
  const current = await loadProfile();
  const profile = {
    ...details,
    installationId: current?.installationId ?? crypto.randomUUID(),
  };
  await profileItem.setValue(profile);
  return profile;
}
