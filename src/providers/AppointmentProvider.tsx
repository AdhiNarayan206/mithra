"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AppointmentRequest,
  AppointmentRequestInput,
} from "@/services/types";
import { supportService } from "@/services/support.service";

interface AppointmentContextValue {
  /** Most recent sample request in this app session. Cleared when the page reloads. */
  request: AppointmentRequest | null;
  submitRequest: (
    input: AppointmentRequestInput,
    signal?: AbortSignal,
  ) => Promise<AppointmentRequest>;
  clearRequest: () => void;
}

const AppointmentContext = createContext<AppointmentContextValue | null>(null);

export function useAppointment(): AppointmentContextValue {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error("useAppointment must be used inside AppointmentProvider.");
  }
  return context;
}

/**
 * Holds the latest sample appointment request in memory only.
 * Deliberately does NOT use localStorage, sessionStorage or cookies.
 */
export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<AppointmentRequest | null>(null);
  const clearRequest = useCallback(() => setRequest(null), []);

  const submitRequest = useCallback(
    async (input: AppointmentRequestInput, signal?: AbortSignal) => {
      const result = await supportService.requestAppointment(input, signal);
      setRequest(result);
      return result;
    },
    [],
  );

  const value = useMemo(
    () => ({ request, submitRequest, clearRequest }),
    [request, submitRequest, clearRequest],
  );

  return <AppointmentContext.Provider value={value}>{children}</AppointmentContext.Provider>;
}
