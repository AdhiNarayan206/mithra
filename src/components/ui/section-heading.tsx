import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  size?: "md" | "lg";
  align?: "left" | "center";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  size = "md",
  align = "left",
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        centered && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2
          id={id}
          className={cn(
            "font-sans text-on-surface",
            eyebrow && "mt-3",
            size === "lg" ? "text-headline-lg" : "text-headline-md",
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-body-md text-muted md:text-body-lg">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
