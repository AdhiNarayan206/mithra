"use client";

import { useCallback, useDeferredValue, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Search, X } from "lucide-react";
import { PageIntro } from "@/components/layout/PageIntro";
import { SampleBadge } from "@/components/safety/SampleBadge";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { StatusPill } from "@/components/ui/status-pill";
import { useAsyncData } from "@/lib/hooks/useAsyncData";
import { cn, minutesLabel } from "@/lib/utils";
import { resourcesService, RESOURCE_CATEGORIES, RESOURCE_KINDS } from "@/services";
import type { ResourceCategory, ResourceItem, ResourceKind } from "@/services/types";

interface ResourcesExplorerProps {
  initialCategory: ResourceCategory | null;
  initialKind: ResourceKind | null;
  initialQuery: string;
}

const CATEGORY_LABELS: Record<ResourceCategory, string> = Object.fromEntries(
  RESOURCE_CATEGORIES.map((option) => [option.id, option.label]),
) as Record<ResourceCategory, string>;

const KIND_LABELS: Record<ResourceKind, string> = Object.fromEntries(
  RESOURCE_KINDS.map((option) => [option.id, option.label]),
) as Record<ResourceKind, string>;

const CATEGORY_TONES: Record<ResourceCategory, string> = {
  academic: "border-primary/70 bg-primary/15 text-on-surface",
  college: "border-secondary/25 bg-surface text-on-surface",
  support: "border-secondary bg-secondary text-neutral",
  wellbeing: "border-secondary/20 bg-neutral text-on-surface",
};

function ResourceCardSkeleton() {
  return (
    <div className="rounded-md border border-secondary/10 bg-neutral p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="mt-6 h-7 w-11/12" />
      <Skeleton className="mt-2 h-7 w-2/3" />
      <Skeleton className="mt-4 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-10/12" />
      <div className="mt-5 flex gap-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <Skeleton className="mt-8 h-4 w-28" />
    </div>
  );
}

function ResourceCard({ item }: { item: ResourceItem }) {
  const tags = item.tags.slice(0, 3);
  const extraTags = item.tags.length - tags.length;

  return (
    <article className="h-full">
      <Link
        href={`/resources/${item.slug}`}
        className="group flex h-full flex-col rounded-md border border-secondary/15 bg-neutral p-5 transition-[border-color,background-color] duration-200 hover:border-secondary/40 hover:bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] leading-4 tracking-[0.06em] uppercase",
              CATEGORY_TONES[item.category],
            )}
          >
            {CATEGORY_LABELS[item.category]}
          </span>
          <span className="font-mono text-label-sm tracking-[0.03em] text-muted">
            {minutesLabel(item.readMinutes)} read
          </span>
        </div>

        <h2 className="mt-4 font-sans text-headline-sm text-on-surface">{item.title}</h2>
        <p className="mt-3 flex-1 text-body-sm text-muted">{item.summary}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <StatusPill tone="default">{KIND_LABELS[item.kind]}</StatusPill>
          <SampleBadge />
        </div>

        <p className="mt-3 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[0.6875rem] leading-4 tracking-[0.04em] text-muted">
          {tags.map((tag, index) => (
            <span key={tag}>
              {index > 0 && <span aria-hidden="true">· </span>}
              {tag}
            </span>
          ))}
          {extraTags > 0 && (
            <span>
              <span aria-hidden="true">· </span>+{extraTags} more
            </span>
          )}
        </p>

        <span className="mt-4 inline-flex min-h-11 items-center justify-between gap-2 border-t border-secondary/10 pt-3 text-body-sm font-medium text-on-surface">
          <span className="underline decoration-secondary/30 underline-offset-4 group-hover:decoration-secondary">
            Open this resource
          </span>
          <ArrowRight
            className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </Link>
    </article>
  );
}

export function ResourcesExplorer({
  initialCategory,
  initialKind,
  initialQuery,
}: ResourcesExplorerProps) {
  const [category, setCategory] = useState<ResourceCategory | null>(initialCategory);
  const [kind, setKind] = useState<ResourceKind | null>(initialKind);
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);

  const listRequest = useAsyncData(
    useCallback(
      (signal: AbortSignal) =>
        resourcesService.list({ category, kind, query: deferredQuery }, signal),
      [category, kind, deferredQuery],
    ),
    { keepPreviousData: true },
  );

  const items = listRequest.data;
  const isLoading = listRequest.status === "loading";
  const hasFilters = category !== null || kind !== null || query.trim().length > 0;

  function resetFilters() {
    setCategory(null);
    setKind(null);
    setQuery("");
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageIntro
        eyebrow="Resources"
        title="Practical help, without the runaround."
        description="Sample guides, checklists, templates and toolkits for deadlines, campus life and asking for support. Everything here is demo content — your college's own offices and policies are the real authority."
      />

      {/* Filters */}
      <section
        aria-label="Search and filter resources"
        className="mt-8 rounded-lg border border-secondary/12 bg-surface p-4 md:p-6"
      >
        <div className="relative">
          <label htmlFor="resources-search" className="sr-only">
            Search resources
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="resources-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by topic, deadline, hostel, sleep…"
            className="min-h-12 w-full rounded-sm border border-secondary/20 bg-neutral py-3 pr-12 pl-10 font-mono text-body-md text-on-surface placeholder:text-muted transition-colors duration-200 hover:border-secondary/35 focus:border-secondary"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-on-surface"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <p id="resource-category-label" className="eyebrow">
              Category
            </p>
            <div
              role="group"
              aria-labelledby="resource-category-label"
              className="scrollbar-none -mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1"
            >
              <Chip selected={category === null} onClick={() => setCategory(null)} className="min-h-12">
                All categories
              </Chip>
              {RESOURCE_CATEGORIES.map((option) => (
                <Chip
                  key={option.id}
                  selected={category === option.id}
                  onClick={() => setCategory(category === option.id ? null : option.id)}
                  className="min-h-12"
                >
                  {option.label}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <p id="resource-kind-label" className="eyebrow">
              Format
            </p>
            <div
              role="group"
              aria-labelledby="resource-kind-label"
              className="scrollbar-none -mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1"
            >
              <Chip selected={kind === null} onClick={() => setKind(null)} className="min-h-12">
                Any format
              </Chip>
              {RESOURCE_KINDS.map((option) => (
                <Chip
                  key={option.id}
                  selected={kind === option.id}
                  onClick={() => setKind(kind === option.id ? null : option.id)}
                  className="min-h-12"
                >
                  {option.label}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section aria-labelledby="resources-results-title" className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 id="resources-results-title" className="font-sans text-headline-sm text-on-surface">
              {hasFilters ? "Resources that match" : "All resources"}
            </h2>
            {isLoading && items && (
              <span className="inline-flex items-center gap-1.5 text-body-sm text-muted">
                <Spinner className="size-4" />
                Updating
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <p
              role="status"
              aria-live="polite"
              className="font-mono text-label-sm tracking-[0.04em] text-muted uppercase"
            >
              {isLoading && !items
                ? "Loading resources…"
                : `${items?.length ?? 0} ${(items?.length ?? 0) === 1 ? "resource" : "resources"} · Sample library`}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-11 items-center gap-1.5 font-mono text-label-sm tracking-[0.04em] text-on-surface uppercase underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="mt-5">
          {isLoading && !items && (
            <div
              className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
              role="status"
              aria-label="Loading resources"
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <ResourceCardSkeleton key={index} />
              ))}
            </div>
          )}

          {listRequest.status === "error" && (
            <ErrorState
              title="The resources didn't load."
              description="It's not something you did. Try again — your search and filters are still where you left them."
              onRetry={listRequest.reload}
            />
          )}

          {listRequest.status === "success" && items && items.length === 0 && (
            <EmptyState
              icon={Search}
              title="No resources match that yet."
              description="Try one category at a time, a different format, or a simpler word like “sleep”, “exam” or “hostel”."
              action={
                <Button
                  variant="secondary"
                  onClick={resetFilters}
                  className="min-h-11 px-5 py-2.5 text-label-sm"
                  leftIcon={<RotateCcw className="size-4" aria-hidden="true" />}
                >
                  Clear filters
                </Button>
              }
            />
          )}

          {items && items.length > 0 && (
            <div
              aria-busy={isLoading}
              className={cn(
                "grid gap-4 transition-opacity duration-200 md:grid-cols-2 xl:grid-cols-3",
                isLoading && "opacity-60",
              )}
            >
              {items.map((item) => (
                <ResourceCard key={item.slug} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cross-link to Support Connect */}
      <section className="mt-10 flex flex-col gap-4 rounded-lg bg-secondary px-5 py-6 text-neutral sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div>
          <h2 className="font-sans text-headline-sm text-neutral">Looking for a person, not a page?</h2>
          <p className="mt-1 max-w-xl text-body-sm text-neutral/75">
            Support Connect has sample counsellor profiles and a simple, no-pressure appointment request.
          </p>
        </div>
        <Link
          href="/support"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start font-mono text-label-sm tracking-[0.05em] text-neutral uppercase underline decoration-neutral/35 underline-offset-4 hover:decoration-primary sm:self-center"
        >
          Open Support Connect
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
