import { getGemPage, readConfirmation, readReference, verificationWindowMs } from "@/lib/gem";
import { reportFailure } from "@/lib/warnings";

export default defineContentScript({
  matches: [
    "https://bidplus.gem.gov.in/bidding/sellerbid/sellerVerify/*",
    "https://bidplus.gem.gov.in/bidding/sellerbid/biddetail/*",
  ],
  main(ctx) {
    const page = getGemPage(location.href);
    if (!page) return;

    let scanTimer: number | undefined;
    let expiryTimer: number | undefined;
    let retryTimer: number | undefined;
    let generation = 0;
    const observer = new MutationObserver(scheduleScan);
    const options = { childList: true, subtree: true, characterData: true };

    function stopWatching() {
      generation++;
      observer.disconnect();
      window.clearTimeout(scanTimer);
      window.clearTimeout(expiryTimer);
      window.clearTimeout(retryTimer);
      scanTimer = undefined;
    }

    function scheduleScan() {
      // Coalesce bursts of DOM mutations without delaying the scan on every change.
      if (scanTimer !== undefined) return;
      observer.disconnect();
      scanTimer = window.setTimeout(checkConfirmation, 500);
    }

    function checkConfirmation() {
      scanTimer = undefined;
      if (ctx.isInvalid || getGemPage(location.href)?.bidId !== page?.bidId) {
        stopWatching();
        return;
      }

      const confirmation = readConfirmation(document);
      if (!confirmation) {
        observer.observe(document.body, options);
        return;
      }
      // Stop scanning before messaging. Only a new verification click can rearm this page.
      stopWatching();
      const current = generation;
      const message = { type: "gem:confirmed", ...confirmation };
      async function send(retry: boolean) {
        if (ctx.isInvalid || current !== generation) return;
        const saved = await browser.runtime.sendMessage(message).catch(() => null);
        if (ctx.isInvalid || current !== generation || saved != null) return;
        if (retry) {
          retryTimer = window.setTimeout(() => void send(false), 3000);
        } else {
          await reportFailure(message.referenceNumber).catch(() =>
            console.warn("Tracker could not save the submission."),
          );
        }
      }
      void send(true);
    }

    function startWatching() {
      stopWatching();
      observer.observe(document.body, options);
      expiryTimer = window.setTimeout(stopWatching, verificationWindowMs);
    }

    ctx.onInvalidated(stopWatching);
    if (page.view === "biddetail") {
      startWatching();
      checkConfirmation();
      return;
    }

    ctx.addEventListener(
      document,
      "click",
      (event) => {
        if (!event.isTrusted || !(event.target instanceof Element)) return;
        if (!event.target.closest("button#bid_submit, button#bid_submit_esign, button#bid_submit_dsc")) return;

        const referenceNumber = readReference(document);
        if (!referenceNumber) return;
        startWatching();
        const current = generation;
        void browser.runtime
          .sendMessage({ type: "gem:started", referenceNumber })
          .catch(() => null)
          .then((started) => {
            if (current !== generation || started === true) return;
            stopWatching();
            if (started == null) {
              void reportFailure(referenceNumber).catch(() => console.warn("Tracker could not register the attempt."));
            }
          });
      },
      { capture: true },
    );
  },
});
