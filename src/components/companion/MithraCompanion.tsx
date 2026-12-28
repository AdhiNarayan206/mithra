import type { CSSProperties } from "react";
import type { CompanionState } from "@/services/types";
import { cn } from "@/lib/utils";

export type CompanionSize = "xs" | "sm" | "md" | "lg" | "xl";

interface MithraCompanionProps {
  state?: CompanionState;
  size?: CompanionSize;
  /**
   * "dark" = dark pebble for light surfaces (default).
   * "light" = paper pebble for dark panels.
   */
  tone?: "dark" | "light";
  label?: string;
  decorative?: boolean;
  /** Used by the breathing exercise. 1 = resting size. */
  breathScale?: number;
  breathDurationMs?: number;
  className?: string;
}

const DEFAULT_LABELS: Record<CompanionState, string> = {
  idle: "Mithra, a small pebble-shaped companion, resting quietly.",
  listening: "Mithra is listening, leaning in with an orbit ring around them.",
  thinking: "Mithra is thinking, with three orange dots above them.",
  breathing: "Mithra is breathing with you, expanding and settling slowly.",
  happy: "Mithra looks bright and happy.",
  calm: "Mithra is calm and still with you.",
};

/**
 * Mithra's original animated shape. All motion lives in CSS and is disabled under
 * `prefers-reduced-motion`; state changes also update the accessible label.
 */
export function MithraCompanion({
  state = "idle",
  size = "md",
  tone = "dark",
  label,
  decorative = false,
  breathScale,
  breathDurationMs,
  className,
}: MithraCompanionProps) {
  const style = {
    "--breath-scale": breathScale ?? 1,
    "--breath-duration": `${breathDurationMs ?? 4000}ms`,
  } as CSSProperties;

  const a11yProps = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": label ?? DEFAULT_LABELS[state] } as const);

  return (
    <span
      className={cn("mithra", className)}
      data-state={state}
      data-size={size}
      data-tone={tone}
      style={style}
      {...a11yProps}
    >
      <span className="mithra__orbit" aria-hidden="true" />
      <span className="mithra__body" aria-hidden="true">
        <span className="mithra__eye mithra__eye--left" />
        <span className="mithra__eye mithra__eye--right" />
        <span className="mithra__dot" />
      </span>
      <span className="mithra__thoughts" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </span>
  );
}
