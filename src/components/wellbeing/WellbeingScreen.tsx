"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { Skeleton } from "@/components/ui/skeleton";
import { parseMoodId, parseTopicId } from "@/lib/constants/taxonomy";
import { WellbeingExplorer } from "@/components/wellbeing/WellbeingExplorer";

function WellbeingFromQuery() {
  const searchParams = useSearchParams();
  const mood = parseMoodId(searchParams.get("mood"));
  const topic = parseTopicId(searchParams.get("topic"));
  const query = searchParams.get("q") ?? "";

  return (
    <WellbeingExplorer
      key={`${mood ?? "any"}-${topic ?? "all"}-${query}`}
      initialMood={mood}
      initialTopic={topic}
      initialQuery={query}
    />
  );
}

function WellbeingFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageIntro
        eyebrow="Wellbeing Space"
        title="Small reads for heavy days."
        description="Short, gentle reads shaped by how you feel and what's on your mind. Everything here is sample content for this demo — not clinical advice, and nothing is saved."
      />
      <div role="status" aria-label="Loading wellbeing space" className="mt-8 rounded-lg border border-secondary/12 bg-surface p-6">
        <Skeleton className="h-12 w-full rounded-sm" />
        <div className="mt-5 flex gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-12 w-24 shrink-0 rounded-full" />
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-64 rounded-md" />
        ))}
      </div>
    </div>
  );
}

export function WellbeingScreen() {
  return (
    <Suspense fallback={<WellbeingFallback />}>
      <WellbeingFromQuery />
    </Suspense>
  );
}
