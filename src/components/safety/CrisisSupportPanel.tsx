"use client";

import { useEffect, useId, useRef } from "react";
import { HelplineCard } from "@/components/safety/HelplineCard";
import { HELPLINES } from "@/lib/constants/site";
import { cn } from "@/lib/utils";

interface CrisisSupportPanelProps {
  className?: string;
}

/**
 * Calm, human-first support panel shown in chat instead of an assistant reply when a
 * message matches the demo crisis keywords. It never offers an AI "answer" here.
 */
export function CrisisSupportPanel({ className }: CrisisSupportPanelProps) {
  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Move focus to the panel so keyboard and screen-reader users land on the support options.
    headingRef.current?.focus({ preventScroll: false });
  }, []);

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "dark-surface rise-in rounded-md bg-secondary p-5 text-neutral md:p-8",
        className,
      )}
    >
      <p className="eyebrow flex items-center gap-2">
        <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
        Support right now
      </p>
      <h3
        id={headingId}
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 max-w-xl font-sans text-headline-md text-neutral"
      >
        You don&apos;t have to carry this alone.
      </h3>
      <p className="mt-4 max-w-2xl text-body-md text-neutral/85">
        Thank you for telling me. I&apos;m an AI, so I can&apos;t keep you safe or contact someone
        for you — but there are people available right now who can help.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <HelplineCard helpline={HELPLINES.teleManas} onDark />
        <HelplineCard helpline={HELPLINES.emergency} onDark />
      </div>

      <p className="mt-5 max-w-2xl text-body-sm text-neutral/80">
        If you can, tell someone nearby that you trust how you&apos;re feeling, or ask them to stay
        with you while you call. If you&apos;re in immediate danger, call 112 or go to the nearest
        emergency department. You can keep talking to Mithra afterwards, but please don&apos;t wait
        alone.
      </p>
    </section>
  );
}
