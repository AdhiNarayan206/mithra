"use client";

import { cn } from "@/lib/utils";

interface ReadingToggleProps {
  comfort: boolean;
  onChange: (next: boolean) => void;
  className?: string;
}

/**
 * Non-persisted long-form reading preference: GeistMono (default) or GeistSans 18px.
 * Stored in React state only; resets when the page reloads.
 */
export function ReadingToggle({ comfort, onChange, className }: ReadingToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={comfort}
      onClick={() => onChange(!comfort)}
      className={cn(
        "inline-flex min-h-11 items-center gap-3 rounded-full border border-secondary/20 bg-neutral px-3.5 py-2 text-left transition-colors duration-200 hover:border-secondary/45",
        className,
      )}
    >
      <span className="font-sans text-label-sm tracking-[0.05em] text-on-surface uppercase">
        Comfort reading
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200",
          comfort ? "border-secondary bg-secondary" : "border-secondary/25 bg-surface",
        )}
      >
        <span
          className={cn(
            "absolute size-4 rounded-full transition-transform duration-200",
            comfort ? "translate-x-[1.375rem] bg-primary" : "translate-x-[0.1875rem] bg-secondary",
          )}
        />
      </span>
    </button>
  );
}
