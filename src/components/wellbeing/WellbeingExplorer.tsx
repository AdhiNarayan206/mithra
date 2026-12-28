"use client";

import { useCallback, useDeferredValue, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, RotateCcw, Search, X } from "lucide-react";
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
import { TOPIC_LABELS } from "@/lib/constants/taxonomy";
import { cn, minutesLabel } from "@/lib/utils";
import { wellbeingService } from "@/services";
import type { MoodId, TopicId, WellbeingItem } from "@/services/types";

interface WellbeingExplorerProps {
  initialMood: MoodId | null;
  initialTopic: TopicId | null;
  initialQuery: string;
}

function CardSkeleton() {
  return (
    <div className="rounded-md border border-secondary/10 bg-neutral p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-4 w-14" />
      </div>
      <Skeleton className="mt-6 h-7 w-11/12" />
      <Skeleton className="mt-4 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-11/12" />
      <Skeleton className="mt-2 h-4 w-3/4" />
      <Skeleton className="mt-8 h-4 w-24" />
    </div>
  );
}

function WellbeingCard({ item }: { item: WellbeingItem }) {
  return (
    <Link
      href={`/wellbeing/${item.slug}`}
      className="group flex h-full flex-col rounded-md border border-secondary/15 bg-neutral p-5 transition-[border-color,background-color] duration-200 hover:border-secondary/40 hover:bg-surface"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill tone="default">{item.kind}</StatusPill>
          <SampleBadge />
        </div>
        <span className="shrink-0 font-mono text-label-sm tracking-[0.03em] text-muted">
          {minutesLabel(item.readMinutes)} read
        </span>
      </div>

      <h2 className="mt-5 font-sans text-headline-sm text-on-surface">{item.title}</h2>
      <p className="mt-3 flex-1 text-body-sm text-muted">{item.summary}</p>

      <div className="mt-5 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[0.6875rem] tracking-[0.05em] text-muted uppercase">
        {item.topics.map((topic, index) => (
          <span key={topic}>
            {index > 0 && <span aria-hidden="true"> · </span>}
            {TOPIC_LABELS[topic]}
          </span>
        ))}
      </div>

      <span className="mt-4 inline-flex min-h-11 items-center justify-between gap-2 border-t border-secondary/10 pt-3 text-body-sm font-medium text-on-surface">
        <span className="underline decoration-secondary/30 underline-offset-4 group-hover:decoration-secondary">
          Open this read
        </span>
        <ArrowRight
          className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

export function WellbeingExplorer({
  initialMood,
  initialTopic,
  initialQuery,
}: WellbeingExplorerProps) {
  const [mood, setMood] = useState<MoodId | null>(initialMood);
  const [topic, setTopic] = useState<TopicId | null>(initialTopic);
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);

  const moodsRequest = useAsyncData(
    useCallback((signal: AbortSignal) => wellbeingService.getMoods(signal), []),
  );
  const topicsRequest = useAsyncData(
    useCallback((signal: AbortSignal) => wellbeingService.getTopics(signal), []),
  );
  const listRequest = useAsyncData(
    useCallback(
      (signal: AbortSignal) =>
        wellbeingService.list({ mood, topic, query: deferredQuery }, signal),
      [mood, topic, deferredQuery],
    ),
    { keepPreviousData: true },
  );

  const items = listRequest.data;
  const isLoading = listRequest.status === "loading";
  const hasFilters = mood !== null || topic !== null || query.trim().length > 0;

  function resetFilters() {
    setMood(null);
    setTopic(null);
    setQuery("");
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageIntro
        eyebrow="Wellbeing Space"
        title="Small reads for heavy days."
        description="Short, gentle reads shaped by how you feel and what's on your mind. Everything here is sample content for this demo — not clinical advice, and nothing is saved."
      />

      {/* Filters */}
      <section aria-label="Filter wellbeing reads" className="mt-8 rounded-lg border border-secondary/12 bg-surface p-4 md:p-6">
        <div className="relative">
          <label htmlFor="wellbeing-search" className="sr-only">
            Search wellbeing reads
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="wellbeing-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by feeling, topic or word…"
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
            <p id="mood-filter-label" className="eyebrow">
              How are you feeling?
            </p>
            <div
              role="group"
              aria-labelledby="mood-filter-label"
              className="scrollbar-none -mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1"
            >
              <Chip selected={mood === null} onClick={() => setMood(null)} className="min-h-12">
                Any mood
              </Chip>
              {moodsRequest.status === "loading" &&
                Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton key={index} className="h-12 w-20 shrink-0 rounded-full" />
                ))}
              {moodsRequest.data?.map((option) => (
                <Chip
                  key={option.id}
                  selected={mood === option.id}
                  onClick={() => setMood(mood === option.id ? null : option.id)}
                  className="min-h-12"
                >
                  {option.label}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <p id="topic-filter-label" className="eyebrow">
              What&apos;s it about?
            </p>
            <div
              role="group"
              aria-labelledby="topic-filter-label"
              className="scrollbar-none -mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1"
            >
              <Chip selected={topic === null} onClick={() => setTopic(null)} className="min-h-12">
                All topics
              </Chip>
              {topicsRequest.status === "loading" &&
                Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton key={index} className="h-12 w-24 shrink-0 rounded-full" />
                ))}
              {topicsRequest.data?.map((option) => (
                <Chip
                  key={option.id}
                  selected={topic === option.id}
                  onClick={() => setTopic(topic === option.id ? null : option.id)}
                  className="min-h-12"
                >
                  {option.label}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        {(moodsRequest.status === "error" || topicsRequest.status === "error") && (
          <p className="mt-4 text-body-sm text-error-text" role="alert">
            Some filters didn&apos;t load, but search and the reads below still work.
          </p>
        )}
      </section>

      {/* Results */}
      <section aria-labelledby="wellbeing-results-title" className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 id="wellbeing-results-title" className="font-sans text-headline-sm text-on-surface">
              {hasFilters ? "Reads that match" : "All reads"}
            </h2>
            {isLoading && items && (
              <span className="inline-flex items-center gap-1.5 text-body-sm text-muted">
                <Spinner className="size-4" />
                Updating
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <p role="status" aria-live="polite" className="font-mono text-label-sm tracking-[0.04em] text-muted uppercase">
              {isLoading && !items
                ? "Loading reads…"
                : `${items?.length ?? 0} ${(items?.length ?? 0) === 1 ? "read" : "reads"} · Sample library`}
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
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading wellbeing reads">
              {Array.from({ length: 6 }).map((_, index) => (
                <CardSkeleton key={index} />
              ))}
            </div>
          )}

          {listRequest.status === "error" && (
            <ErrorState
              title="The wellbeing reads didn't load."
              description="It's not something you did. Try again — your filters are still where you left them."
              onRetry={listRequest.reload}
            />
          )}

          {listRequest.status === "success" && items && items.length === 0 && (
            <EmptyState
              icon={Search}
              title="Nothing matches that mix yet."
              description="Some reads only carry one or two topics. Try clearing a filter or searching for a single word like “sleep” or “exams”."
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
                <WellbeingCard key={item.slug} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Link across to Relief */}
      <section className="mt-10 flex flex-col gap-4 rounded-lg bg-secondary px-5 py-6 text-neutral sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-neutral/10 text-primary" aria-hidden="true">
            <BookOpen className="size-5" />
          </span>
          <div>
            <h2 className="font-sans text-headline-sm text-neutral">Want something to do, not just read?</h2>
            <p className="mt-1 max-w-xl text-body-sm text-neutral/75">
              Try a two-minute breathing pause, grounding, a short focus timer or “Let it drift”.
            </p>
          </div>
        </div>
        <Link
          href="/relief"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start font-mono text-label-sm tracking-[0.05em] text-neutral uppercase underline decoration-neutral/35 underline-offset-4 hover:decoration-primary sm:self-center"
        >
          Open Stress Relief
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
