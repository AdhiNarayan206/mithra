import { cn } from "@/lib/utils";

interface SampleBadgeProps {
  label?: string;
  tone?: "light" | "dark";
  className?: string;
}

/** Visible label for invented counsellors, slots, resources and college contacts. */
export function SampleBadge({ label = "Sample data", tone = "light", className }: SampleBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-sans text-[0.6875rem] leading-4 tracking-[0.06em] uppercase",
        tone === "light"
          ? "border-secondary/20 bg-neutral text-muted"
          : "border-neutral/25 bg-transparent text-neutral",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-primary" aria-hidden="true" />
      {label}
    </span>
  );
}
