import { persistProfile, saveProfileRequest } from "@/lib/profile";
import { gemRequest, handleGemRequest } from "@/lib/submissions";

export default defineBackground(() => {
  const action = browser.action ?? browser.browserAction;
  const injectingTabs = new Set<number>();

  // Serialize profile changes and submission updates across tabs.
  let writes = Promise.resolve();
  browser.runtime.onMessage.addListener((message, sender, reply) => {
    const profile = saveProfileRequest.safeParse(message);
    const gem = gemRequest.safeParse(message);
    const url = sender.url;
    const tabId = sender.tab?.id;
    let write: () => Promise<unknown>;
    if (profile.success) {
      write = () => persistProfile(profile.data.details);
    } else if (gem.success && url && sender.frameId === 0 && tabId != null && tabId >= 0) {
      const receivedAt = Date.now();
      write = () => handleGemRequest(url, tabId, gem.data, receivedAt);
    } else {
      return;
    }

    const save = writes.then(write);
    writes = save.then(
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
