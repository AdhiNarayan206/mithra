"use client";

import { useEffect } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { UrgentHelpButton } from "@/components/safety/UrgentHelpButton";
import { ErrorState } from "@/components/ui/error-state";

export default function RootError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Mithra page error", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col bg-neutral">
      <header className="border-b border-secondary/10">
        <div className="container-page flex h-[68px] items-center justify-between gap-4 md:h-20">
          <Wordmark />
          <UrgentHelpButton />
        </div>
      </header>
      <main id="main-content" className="container-page flex flex-1 items-center py-16">
        <div className="mx-auto w-full max-w-2xl">
          <p className="eyebrow">Something went wrong</p>
          <h1 className="mt-3 font-sans text-headline-lg text-on-surface">
            This page couldn&apos;t finish loading.
          </h1>
          <p className="mt-4 max-w-xl text-body-md text-muted">
            It&apos;s not something you did. You can try again — your place isn&apos;t lost. If you
            need urgent support right now, use the Urgent help button above.
          </p>
          <ErrorState className="mt-8" onRetry={retry} retryLabel="Try loading again" />
        </div>
      </main>
    </div>
  );
}
