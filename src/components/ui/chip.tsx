import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ChipProps extends ComponentPropsWithRef<"button"> {
  selected?: boolean;
  icon?: ReactNode;
}

/**
 * Selectable filter/choice chip. The visual pill stays compact (design.md chip token)
 * while the hit area is at least 44px tall for touch accessibility.
 */
export function Chip({
  selected = false,
  icon,
  className,
  children,
  type = "button",
  ...rest
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border px-4 py-2 font-sans text-label-sm tracking-[0.04em] uppercase transition-[background-color,border-color,color] duration-200",
        selected
          ? "border-secondary bg-secondary text-neutral"
          : "border-secondary/20 bg-neutral text-on-surface hover:border-secondary/45 hover:bg-surface",
        className,
      )}
      {...rest}
    >
      {selected ? (
        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
      ) : (
        icon
      )}
      {children}
    </button>
  );
}
