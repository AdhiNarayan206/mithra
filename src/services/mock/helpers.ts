/** Small utilities shared by the mock service implementations. */

export function abortError(): DOMException {
  return new DOMException("The request was cancelled.", "AbortError");
}

/** Resolve after `ms`, rejecting with AbortError if the signal fires first. */
export function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortError());
      return;
    }

    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", handleAbort);
      resolve();
    }, ms);

    function handleAbort() {
      clearTimeout(timer);
      reject(abortError());
    }

    signal?.addEventListener("abort", handleAbort, { once: true });
  });
}

export function assertNotAborted(signal?: AbortSignal): void {
  if (signal?.aborted) throw abortError();
}

/** Tiny artificial latency so loading states are real without being annoying. */
export const MOCK_LATENCY = {
  list: 260,
  detail: 140,
  submit: 900,
  chatThink: 850,
} as const;
