import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "headline-display",
        "headline-lg",
        "headline-md",
        "headline-sm",
        "body-lg",
        "body-md",
        "body-sm",
        "label-lg",
        "label-md",
        "label-sm",
        "mono-xs",
      ],
      spacing: ["xs", "sm", "md", "lg", "xl"],
      radius: ["sm", "md", "lg", "xl"],
    },
  },
});

/** Merge Tailwind classes without losing custom design-token utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "1 min" / "5 min" helper used by cards and source metadata. */
export function minutesLabel(minutes: number): string {
  return `${minutes} min`;
}

export function toError(value: unknown): Error {
  if (value instanceof Error) return value;
  return new Error(typeof value === "string" ? value : "Something went wrong.");
}

export function isAbortError(value: unknown): boolean {
  return value instanceof DOMException && value.name === "AbortError";
}

/** Stable-enough id for in-memory chat messages (never persisted). */
export function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
