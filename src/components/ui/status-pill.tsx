import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatusPillProps {
  children: ReactNode;
  tone?: "default" | "outline" | "orange" | "dark";
  className?: string;
}

/** Static, compact metadata pill (not interactive, so it stays below the 44px target). */
export function StatusPill({ children, tone = "default", className }: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-sans text-[0.6875rem] leading-4 tracking-[0.05em] uppercase",
        tone === "default" && "bg-tertiary text-on-surface",
        tone === "outline" && "border border-secondary/20 bg-transparent text-on-surface",
        tone === "orange" && "bg-primary text-on-surface",
        tone === "dark" && "bg-secondary text-neutral",
        className,
      )}
    >
      {children}
    </span>
  );
}
