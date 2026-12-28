"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { Skeleton } from "@/components/ui/skeleton";
import { ResourcesExplorer } from "@/components/resources/ResourcesExplorer";
import { RESOURCE_CATEGORIES, RESOURCE_KINDS } from "@/services";
import type { ResourceCategory, ResourceKind } from "@/services/types";

function parseCategory(value: string | null): ResourceCategory | null {
  return RESOURCE_CATEGORIES.some((option) => option.id === value)
    ? (value as ResourceCategory)
    : null;
}

function parseKind(value: string | null): ResourceKind | null {
  return RESOURCE_KINDS.some((option) => option.id === value) ? (value as ResourceKind) : null;
}

function ResourcesFromQuery() {
  const searchParams = useSearchParams();
  const category = parseCategory(searchParams.get("category"));
  const kind = parseKind(searchParams.get("kind"));
  const query = searchParams.get("q") ?? "";

  return (
    <ResourcesExplorer
      key={`${category ?? "all"}-${kind ?? "any"}-${query}`}
      initialCategory={category}
      initialKind={kind}
      initialQuery={query}
    />
  );
}

function ResourcesFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageIntro
        eyebrow="Resources"
        title="Practical help, without the runaround."
        description="Sample guides, checklists, templates and toolkits for deadlines, campus life and asking for support. Everything here is demo content — your college's own offices and policies are the real authority."
      />
      <div
        role="status"
        aria-label="Loading resources"
        className="mt-8 rounded-lg border border-secondary/12 bg-surface p-6"
      >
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

export function ResourcesScreen() {
  return (
    <Suspense fallback={<ResourcesFallback />}>
      <ResourcesFromQuery />
    </Suspense>
  );
}
