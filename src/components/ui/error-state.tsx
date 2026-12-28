"use client";

import type { ReactNode } from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  action?: ReactNode;
  className?: string;
}

/** Recoverable, non-judgmental error panel. Uses role=alert. */
export function ErrorState({
  title = "This part didn't load.",
  description = "It's not something you did. The demo service may have hiccuped — you can try again.",
  onRetry,
  retryLabel = "Try again",
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-md border border-error/30 bg-surface px-5 py-6 md:px-8 md:py-8",
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <span
          className="grid size-11 shrink-0 place-items-center rounded-full border border-error/30 bg-neutral text-error"
          aria-hidden="true"
        >
          <TriangleAlert className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-label-sm tracking-[0.06em] text-error-text uppercase">
            Something got in the way
          </p>
          <h3 className="mt-2 font-sans text-headline-sm text-on-surface">{title}</h3>
          <p className="mt-2 max-w-xl text-body-md text-muted">{description}</p>
          {(onRetry || action) && (
            <div className="mt-5 flex flex-wrap items-center gap-4">
              {onRetry && (
                <Button
                  variant="secondary"
                  onClick={onRetry}
                  className="min-h-11 px-5 py-2.5 text-label-sm"
                  leftIcon={<RefreshCw className="size-4" aria-hidden="true" />}
                >
                  {retryLabel}
                </Button>
              )}
              {action}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
