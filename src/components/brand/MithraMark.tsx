import { cn } from "@/lib/utils";

interface MithraMarkProps {
  className?: string;
  /** "dark" = dark pebble for light surfaces, "light" = paper pebble for dark surfaces. */
  tone?: "dark" | "light";
  title?: string;
}

/** Original Mithra pebble mark. */
export function MithraMark({ className, tone = "dark", title }: MithraMarkProps) {
  const body = tone === "dark" ? "#232323" : "#f1eee7";
  const eye = tone === "dark" ? "#f1eee7" : "#232323";

  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-8 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path
        d="M16 2.2c5.4 0 10.2 2.8 11.3 7.9 1.1 5.2-1.5 11.3-5.9 14.6-4 2.9-10.8 3-14.6-.2C2.9 21.1 2.4 14.2 5 9.1 7.2 4.9 11.1 2.2 16 2.2Z"
        fill={body}
      />
      <ellipse cx="12.1" cy="13.2" rx="1.55" ry="3.1" fill={eye} />
      <ellipse cx="19.9" cy="13.2" rx="1.55" ry="3.1" fill={eye} />
      <circle cx="16" cy="21.5" r="1.7" fill="#ff9100" />
    </svg>
  );
}
