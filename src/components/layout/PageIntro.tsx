import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageIntroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  descriptionClassName?: string;
  actions?: ReactNode;
  size?: "md" | "lg";
  className?: string;
}

/** Editorial page opener used across the app shell. */
export function PageIntro({
  eyebrow,
  title,
  description,
  descriptionClassName,
  actions,
  size = "md",
  className,
}: PageIntroProps) {
  return (
    <header className={cn("max-w-3xl", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1
        className={cn(
          "font-sans text-on-surface",
          eyebrow && "mt-3",
          size === "lg" ? "text-headline-lg" : "text-headline-md",
        )}
      >
        {title}
      </h1>
      {description && (
        <div
          className={cn(
            "mt-4 max-w-2xl text-body-md text-muted md:text-body-lg",
            descriptionClassName,
          )}
        >
          {description}
        </div>
      )}
      {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
}
