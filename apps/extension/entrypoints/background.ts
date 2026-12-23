import { persistProfile, saveProfileRequest } from "@/lib/profile";
import { cleanExpiredAttempts, gemRequest, handleGemRequest } from "@/lib/submissions";
import { reportFailure } from "@/lib/warnings";

const cleanupAlarm = "tracker-cleanup";

export default defineBackground(() => {
  if (import.meta.env.FIREFOX) {
    // WXT's Chromium-based types omit Firefox's sidebarAction API.
    const { sidebarAction } = browser as typeof browser & { sidebarAction: { toggle(): Promise<void> } };
    const action = browser.action ?? browser.browserAction;
    action.onClicked.addListener(() => {
      void sidebarAction.toggle().catch(() => console.warn("Tracker could not toggle the sidebar."));
    });
  } else {
    void browser.sidePanel
      .setPanelBehavior({ openPanelOnActionClick: true })
      .catch(() => console.warn("Tracker could not enable the side panel."));
  }

  // Serialize profile changes and submission updates across tabs.
  let writes = Promise.resolve();
  function enqueue(write: () => Promise<unknown>) {
    const result = writes.then(write);
    writes = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  browser.alarms.onAlarm.addListener(({ name }) => {
    if (name === cleanupAlarm) void enqueue(cleanExpiredAttempts).catch(() => console.warn("Tracker cleanup failed."));
  });
  void browser.alarms
    .get(cleanupAlarm)
    .then(async (alarm) => {
      if (!alarm) await browser.alarms.create(cleanupAlarm, { periodInMinutes: 5 });
    })
    .catch(() => console.warn("Tracker could not schedule cleanup."));

  browser.runtime.onMessage.addListener((message, sender, reply) => {
    const profile = saveProfileRequest.safeParse(message);
    const gem = gemRequest.safeParse(message);
    const url = sender.url;
    const tabId = sender.tab?.id;
    let write: () => Promise<unknown>;
    if (profile.success) {
      write = () => persistProfile(profile.data.details, profile.data.expected);
    } else if (gem.success && url && sender.frameId === 0 && tabId != null && tabId >= 0) {
      const receivedAt = Date.now();
      write = async () => {
        try {
          return await handleGemRequest(url, tabId, gem.data, receivedAt);
        } catch {
          await reportFailure(gem.data.referenceNumber);
          return null;
        }
      };
    } else {
      return;
    }

    void enqueue(write).then(reply, () => reply(null));
    return true;
  });
});
