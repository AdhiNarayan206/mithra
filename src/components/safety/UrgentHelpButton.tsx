"use client";

import { LifeBuoy } from "lucide-react";
import { useUrgentHelp } from "@/providers/UrgentHelpProvider";
import { cn } from "@/lib/utils";

interface UrgentHelpButtonProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Always-available urgent help trigger. Rendered in every page header; opens the
 * global help dialog with Tele-MANAS 14416 and emergency 112.
 */
export function UrgentHelpButton({ tone = "light", className }: UrgentHelpButtonProps) {
  const { openUrgentHelp } = useUrgentHelp();

  return (
    <button
      type="button"
      onClick={openUrgentHelp}
      aria-haspopup="dialog"
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-label-sm tracking-[0.05em] uppercase transition-[background-color,border-color,color] duration-200",
        tone === "light"
          ? "border-secondary/25 bg-neutral text-on-surface hover:border-secondary hover:bg-surface"
          : "border-neutral/30 bg-transparent text-neutral hover:bg-neutral hover:text-on-surface",
        className,
      )}
    >
      <span className="relative grid size-4 place-items-center" aria-hidden="true">
        <span className="absolute size-2 rounded-full bg-primary" />
      </span>
      <LifeBuoy className="hidden size-4 sm:block" aria-hidden="true" />
      <span>Urgent help</span>
    </button>
  );
}
