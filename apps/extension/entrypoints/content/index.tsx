import { createRoot, type Root } from "react-dom/client";

import { createShadowRootUi } from "wxt/utils/content-script-ui/shadow-root";

import { TrackerDrawer } from "./tracker-drawer";

import styles from "./style.css?inline";

export default defineContentScript({
  registration: "runtime",
  async main(ctx) {
    // Report the drawer as open while its shadow root is still being created.
    let host: HTMLElement | undefined;
    const respond: Parameters<typeof browser.runtime.onMessage.addListener>[0] = (message, _sender, reply) => {
      if (message === "tracker:is-open") reply(host?.isConnected ?? true);
    };
    browser.runtime.onMessage.addListener(respond);
    ctx.onInvalidated(() => browser.runtime.onMessage.removeListener(respond));

    try {
      // Bundle styles with the click-injected script so no host permissions are needed.
      const ui = await createShadowRootUi<Root>(ctx, {
        name: "tenderlayer-tracker",
        position: "modal",
        mode: "closed",
        isolateEvents: true,
        css: styles.replaceAll(":root", ":host"),
        onMount(container) {
          const mount = document.createElement("div");
          container.append(mount);
          const root = createRoot(mount);
          root.render(<TrackerDrawer portalContainer={container} onClosed={() => ctx.abort()} />);
          return root;
        },
        onRemove: (root) => root?.unmount(),
      });

      if (ctx.isInvalid) return;
      ui.mount();
      host = ui.shadowHost;
    } catch (error) {
      ctx.abort();
      throw error;
    }
  },
});
