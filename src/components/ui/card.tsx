import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends ComponentPropsWithoutRef<"div"> {
  /**
   * paper = card token (neutral bg, 1px border, 8px radius).
   * surface = inset paper for use on neutral backgrounds.
   * dark = editorial dark panel for emphasis and safety content.
   */
  tone?: "paper" | "surface" | "dark";
}

export function Card({ tone = "paper", className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-md",
        tone === "paper" && "border border-secondary/15 bg-neutral text-on-surface",
        tone === "surface" && "border border-secondary/12 bg-surface text-on-surface",
        tone === "dark" && "dark-surface bg-secondary text-neutral",
        className,
      )}
      {...rest}
    />
  );
}
