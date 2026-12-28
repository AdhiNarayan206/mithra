"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { Skeleton } from "@/components/ui/skeleton";
import { ReliefWorkspace, type ReliefToolId } from "@/components/relief/ReliefWorkspace";
import type { FocusMinutes } from "@/components/relief/FocusTimer";

const TOOL_IDS: readonly ReliefToolId[] = ["breathing", "grounding", "focus", "drift"];
const FOCUS_MINUTES: readonly FocusMinutes[] = [5, 10, 15];

function parseTool(value: string | null): ReliefToolId {
  return value && (TOOL_IDS as readonly string[]).includes(value) ? (value as ReliefToolId) : "breathing";
}

function parseMinutes(value: string | null): FocusMinutes {
  const parsed = Number(value);
  return (FOCUS_MINUTES as readonly number[]).includes(parsed) ? (parsed as FocusMinutes) : 10;
}

function ReliefFromQuery() {
  const searchParams = useSearchParams();
  const tool = parseTool(searchParams.get("tool"));
  const minutes = parseMinutes(searchParams.get("minutes"));

  return (
    <ReliefWorkspace
      key={`${tool}-${minutes}`}
      initialTool={tool}
      initialMinutes={minutes}
    />
  );
}

function ReliefFallback() {
  return (
    <div role="status" aria-label="Loading Stress Relief" className="mx-auto w-full max-w-6xl">
      <div className="rounded-lg border border-secondary/12 bg-surface p-4">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-[52px] rounded-md" />
          ))}
        </div>
        <Skeleton className="mt-4 h-4 w-64" />
        <div className="mt-5 rounded-lg border border-secondary/12 bg-neutral p-6">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="mt-3 h-10 w-11/12 max-w-lg" />
          <Skeleton className="mt-6 h-48 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ReliefScreen() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageIntro
        eyebrow="Stress Relief"
        title="A small pause, when everything feels loud."
        description="Four short practices you can do between classes or before sleep. No streaks, no scores, no pressure to finish — pick one and stop whenever you like."
      />
      <div className="mt-7">
        <Suspense fallback={<ReliefFallback />}>
          <ReliefFromQuery />
        </Suspense>
      </div>
    </div>
  );
}
