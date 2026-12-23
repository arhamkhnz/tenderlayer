import { storage } from "wxt/utils/storage";

import { withStorageRetry } from "./storage-retry";

const warning = storage.defineItem<string>("local:recording-warning");
const fallback = storage.defineItem<string>("session:recording-warning");

export async function reportFailure(reference: string) {
  try {
    await withStorageRetry(() => warning.setValue(reference));
    await fallback.removeValue().catch(() => undefined);
  } catch {
    await fallback.setValue(reference);
  }
}

export async function readFailure() {
  const [session, local] = await Promise.allSettled([fallback.getValue(), warning.getValue()]);
  if (session.status === "fulfilled" && session.value) return session.value;
  if (local.status === "fulfilled") return local.value;
  throw local.reason;
}

export function watchFailure(onChange: () => void) {
  const stopLocal = warning.watch(onChange);
  const stopSession = fallback.watch(onChange);
  return () => {
    stopLocal();
    stopSession();
  };
}

export async function dismissFailure() {
  await Promise.all([warning.removeValue(), fallback.removeValue()]);
}
