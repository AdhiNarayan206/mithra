import { cn } from "@/lib/utils";

/** Decorative loading block. Pair with an aria-live/role=status wrapper containing text. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-secondary/10", className)} />;
}
