import { persistProfile, saveProfileRequest } from "@/lib/profile";

export default defineBackground(() => {
  const action = browser.action ?? browser.browserAction;
  const injectingTabs = new Set<number>();

  // Queue the entire read-modify-write so concurrent setup tabs share one installation ID.
  let profileWrites = Promise.resolve();
  browser.runtime.onMessage.addListener((message, _sender, reply) => {
    const request = saveProfileRequest.safeParse(message);
    if (!request.success) return;

    const save = profileWrites.then(() => persistProfile(request.data.details));
    profileWrites = save.then(
      () => undefined,
      () => undefined,
    );
    void save.then(reply, () => reply(null));
    return true;
  });

  action.onClicked.addListener(async (tab) => {
    const tabId = tab.id;
    if (tabId == null || injectingTabs.has(tabId)) return;

    // Serialize the probe and injection so two clicks can't both see a closed drawer.
    injectingTabs.add(tabId);
    const file = "/content-scripts/content.js";
    try {
      const open = await browser.tabs.sendMessage(tabId, "tracker:is-open", { frameId: 0 }).catch(() => false);
      if (open) return;

      if (browser.runtime.getManifest().manifest_version === 2) {
        await browser.tabs.executeScript(tabId, { file });
      } else {
        await browser.scripting.executeScript({ target: { tabId }, files: [file] });
      }
    } catch (error) {
      console.warn("Tracker could not open on this page.", error);
      await action.setTitle({ tabId, title: "Tracker can’t open here. Try a regular webpage." });
    } finally {
      injectingTabs.delete(tabId);
    }
  });
});
