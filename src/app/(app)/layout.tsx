import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { AppointmentProvider } from "@/providers/AppointmentProvider";

/** App chrome + in-memory sample appointment state for the six app spaces. */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppointmentProvider>
      <AppShell>{children}</AppShell>
    </AppointmentProvider>
  );
}
