import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

/** Calm, non-blaming empty state with role=status for assistive tech. */
export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex flex-col items-center rounded-md border border-dashed border-secondary/25 bg-surface/60 px-5 py-10 text-center md:px-10 md:py-14",
        className,
      )}
    >
      {Icon && (
        <span
          className="mb-4 grid size-12 place-items-center rounded-full border border-secondary/15 bg-neutral text-on-surface"
          aria-hidden="true"
        >
          <Icon className="size-5" />
        </span>
      )}
      <h3 className="font-sans text-headline-sm text-on-surface">{title}</h3>
      <p className="mt-2 max-w-md text-body-md text-muted">{description}</p>
      {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
