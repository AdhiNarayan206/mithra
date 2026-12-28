import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

interface IconButtonProps extends ComponentPropsWithRef<"button"> {
  /** Accessible name; also used as the tooltip title. */
  label: string;
  tone?: "light" | "dark";
}

/** Compact 44px icon button for close controls and similar utility actions. */
export function IconButton({
  label,
  tone = "light",
  className,
  children,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
        tone === "dark"
          ? "border-neutral/25 text-neutral hover:bg-neutral hover:text-on-surface"
          : "border-secondary/20 text-on-surface hover:border-secondary hover:bg-surface",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
