// Retry individual storage operations, never the verification click or the entire save.
export async function withStorageRetry<T>(operation: () => Promise<T>): Promise<T> {
  for (const delay of [250, 1000]) {
    try {
      return await operation();
    } catch {
      await new Promise<void>((resolve) => setTimeout(resolve, delay));
    }
  }
  return operation();
}
