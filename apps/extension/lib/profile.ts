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

async function createInstallationId() {
  const id = await browser.runtime.sendMessage("tracker:create-installation-id");
  return z.uuidv4().parse(id);
}

export async function loadProfile() {
  const profile = await profileItem.getValue();
  return profile === null ? null : profileSchema.parse(profile);
}

export async function saveProfile(details: ProfileDetails): Promise<Profile> {
  const current = await loadProfile();
  const profile = {
    ...details,
    installationId: current?.installationId ?? (await createInstallationId()),
  };
  await profileItem.setValue(profile);
  return profile;
}
