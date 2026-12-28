"use client";

import { useCallback, useEffect, useState } from "react";
import { isAbortError, toError } from "@/lib/utils";

export type AsyncStatus = "loading" | "success" | "error";

interface AsyncState<T> {
  loader: ((signal: AbortSignal) => Promise<T>) | null;
  nonce: number;
  data?: T;
  error?: Error;
}

export interface AsyncDataResult<T> {
  data: T | undefined;
  error: Error | null;
  status: AsyncStatus;
  reload: () => void;
}

/**
 * Small data-fetching hook for the mock service layer.
 *
 * Pass a memoised loader (useCallback) that accepts an AbortSignal. The hook cancels
 * in-flight work when the loader changes or the component unmounts, and derives the
 * loading state instead of setting it synchronously inside an effect.
 */
export function useAsyncData<T>(
  loader: (signal: AbortSignal) => Promise<T>,
  options: { keepPreviousData?: boolean } = {},
): AsyncDataResult<T> {
  const [nonce, setNonce] = useState(0);
  const [state, setState] = useState<AsyncState<T>>({ loader: null, nonce: -1 });
  const reload = useCallback(() => setNonce((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const requestNonce = nonce;

    loader(controller.signal).then(
      (data) => {
        if (!active) return;
        setState({ loader, nonce: requestNonce, data });
      },
      (error: unknown) => {
        if (!active || isAbortError(error) || controller.signal.aborted) return;
        setState({ loader, nonce: requestNonce, error: toError(error) });
      },
    );

    return () => {
      active = false;
      controller.abort();
    };
  }, [loader, nonce]);

  const matches = state.loader === loader && state.nonce === nonce;
  const status: AsyncStatus = !matches ? "loading" : state.error ? "error" : "success";
  const usePrevious = options.keepPreviousData && !matches;

  return {
    data: matches ? state.data : usePrevious ? state.data : undefined,
    error: matches ? (state.error ?? null) : null,
    status,
    reload,
  };
}
