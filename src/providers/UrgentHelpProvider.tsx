"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { UrgentHelpDialog } from "@/components/safety/UrgentHelpDialog";

interface UrgentHelpContextValue {
  openUrgentHelp: () => void;
}

const UrgentHelpContext = createContext<UrgentHelpContextValue | null>(null);

export function useUrgentHelp(): UrgentHelpContextValue {
  const context = useContext(UrgentHelpContext);
  if (!context) {
    throw new Error("useUrgentHelp must be used inside UrgentHelpProvider.");
  }
  return context;
}

/** Owns the single urgent-help dialog so any header button can open it. */
export function UrgentHelpProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openUrgentHelp = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openUrgentHelp }), [openUrgentHelp]);

  return (
    <UrgentHelpContext.Provider value={value}>
      {children}
      <UrgentHelpDialog open={open} onOpenChange={setOpen} />
    </UrgentHelpContext.Provider>
  );
}
