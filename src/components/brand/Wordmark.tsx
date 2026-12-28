import Link from "next/link";
import { cn } from "@/lib/utils";
import { MithraMark } from "./MithraMark";

interface WordmarkProps {
  href?: string;
  tone?: "dark" | "light";
  className?: string;
  markClassName?: string;
}

export function Wordmark({ href = "/", tone = "dark", className, markClassName }: WordmarkProps) {
  return (
    <Link
      href={href}
      aria-label="Mithra — home"
      className={cn("group inline-flex shrink-0 items-center gap-2.5 rounded-sm", className)}
    >
      <MithraMark
        tone={tone}
        className={cn("size-8 transition-transform duration-300 group-hover:-rotate-6", markClassName)}
      />
      <span
        className={cn(
          "font-sans text-[1.5rem] leading-none font-medium tracking-[-0.02em]",
          tone === "dark" ? "text-on-surface" : "text-neutral",
        )}
      >
        Mithra
      </span>
    </Link>
  );
}
