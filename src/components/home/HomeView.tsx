"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Library,
  LockKeyhole,
  MessageCircle,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { MithraCompanion } from "@/components/companion/MithraCompanion";
import { PageIntro } from "@/components/layout/PageIntro";
import { Chip } from "@/components/ui/chip";
import { ErrorState } from "@/components/ui/error-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusPill } from "@/components/ui/status-pill";
import { useAsyncData } from "@/lib/hooks/useAsyncData";
import { cn } from "@/lib/utils";
import { homeService, wellbeingService } from "@/services";
import type {
  MoodId,
  MoodOption,
  QuickActionIcon,
  Suggestion,
  SuggestionKind,
} from "@/services/types";

const QUICK_ACTION_ICONS: Record<QuickActionIcon, LucideIcon> = {
  chat: MessageCircle,
  wind: Wind,
  book: BookOpen,
  support: HeartHandshake,
  library: Library,
};

const SUGGESTION_ICONS: Record<SuggestionKind, LucideIcon> = {
  talk: MessageCircle,
  practice: Wind,
  read: BookOpen,
  support: HeartHandshake,
  library: Library,
};

const MOOD_SUGGESTION_COPY: Record<MoodId, string> = {
  low: "No fixing required. Pick one small thing, or none at all.",
  heavy: "Let's make the next bit lighter. Start with whichever feels doable.",
  okay: "A steady day is a good time for one small thing that's just for you.",
  good: "You've got a bit of steadiness — here's how to use it gently.",
  bright: "Use the energy on something that matters to you, without turning it into a race.",
};

const DEFAULT_SUGGESTION_COPY =
  "Three things you could do today. None of them is a task you have to earn.";

function MoodCheckIn({
  moods,
  status,
  selectedMood,
  onSelect,
  onRetry,
}: {
  moods: MoodOption[] | undefined;
  status: "loading" | "success" | "error";
  selectedMood: MoodOption | undefined;
  onSelect: (mood: MoodId | null) => void;
  onRetry: () => void;
}) {
  const tone = selectedMood?.panelTone ?? "surface";
  const isDark = tone === "dark";
  const isPrimary = tone === "primary";
  const companionState = selectedMood?.companionState ?? "idle";

  const panelClass = cn(
    "rounded-lg border p-5 transition-colors duration-300 md:p-8",
    isDark && "dark-surface border-transparent bg-secondary text-neutral",
    tone === "surface" && "border-secondary/12 bg-surface text-on-surface",
    tone === "neutral" && "border-secondary/15 bg-neutral text-on-surface",
    isPrimary && "border-primary bg-primary text-on-surface",
  );

  return (
    <section aria-labelledby="mood-checkin-title" className={panelClass}>
      <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-8">
        <div className="flex flex-col items-center text-center md:w-48">
          <MithraCompanion
            state={companionState}
            size="lg"
            tone={isDark ? "light" : "dark"}
            interactive
          />
          <p
            className={cn(
              "eyebrow mt-2 flex items-center gap-2",
              isDark && "text-neutral/70",
              isPrimary && "text-on-surface/75",
            )}
          >
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Mithra
          </p>
        </div>

        <div>
          <p className={cn("eyebrow", isDark && "text-neutral/70", isPrimary && "text-on-surface/75")}>
            Mood check-in · Just for right now
          </p>
          <h2
            id="mood-checkin-title"
            className={cn(
              "mt-2 font-sans text-headline-md",
              isDark ? "text-neutral" : "text-on-surface",
            )}
          >
            {selectedMood ? selectedMood.feeling : "How are you arriving today?"}
          </h2>
          <p
            className={cn(
              "mt-2 max-w-xl text-body-sm md:text-body-md",
              isDark ? "text-neutral/75" : isPrimary ? "text-on-surface/80" : "text-muted",
            )}
            aria-live="polite"
          >
            {selectedMood
              ? selectedMood.description
              : "Pick whichever is closest. There's no wrong answer, and nothing is saved after you reload."}
          </p>

          <div className="mt-5" role="group" aria-label="Choose your mood">
            {status === "loading" && (
              <div className="flex flex-wrap gap-2" role="status" aria-label="Loading mood options">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton key={index} className="h-12 w-[5.5rem] rounded-full" />
                ))}
              </div>
            )}

            {status === "error" && (
              <ErrorState
                className="py-4"
                title="Mood options didn't load."
                description="You can still use everything else on this page, or try loading the check-in again."
                onRetry={onRetry}
              />
            )}

            {moods && status === "success" && (
              <div className="flex flex-wrap gap-2">
                {moods.map((mood) => {
                  const selected = mood.id === selectedMood?.id;
                  return (
                    <div key={mood.id} className="min-w-[5.25rem] flex-1 sm:flex-none">
                      <Chip
                        selected={selected}
                        onClick={() => onSelect(selected ? null : mood.id)}
                        className={cn(
                          "min-h-12 w-full",
                          isDark &&
                            !selected &&
                            "border-neutral/25 bg-transparent text-neutral hover:border-neutral/60 hover:bg-neutral/10",
                          isPrimary &&
                            !selected &&
                            "border-on-surface/25 bg-transparent text-on-surface hover:border-on-surface/60 hover:bg-neutral/30",
                          isPrimary && selected && "border-on-surface bg-on-surface text-neutral",
                        )}
                      >
                        {mood.label}
                      </Chip>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {selectedMood && (
            <p
              className={cn(
                "mt-4 text-body-sm",
                isDark ? "text-neutral/70" : isPrimary ? "text-on-surface/80" : "text-muted",
              )}
            >
              Suggestions below are shaped around feeling{" "}
              <strong className={isDark ? "font-semibold text-neutral" : "font-semibold text-on-surface"}>
                {selectedMood.label.toLowerCase()}
              </strong>
              . Tap it again to clear.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function SuggestionCard({ suggestion }: { suggestion: Suggestion }) {
  const Icon = SUGGESTION_ICONS[suggestion.kind];
  return (
    <article className="flex h-full flex-col rounded-md border border-secondary/15 bg-neutral p-5">
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-full border border-secondary/15 bg-surface text-on-surface"
          aria-hidden="true"
        >
          <Icon className="size-[1.125rem]" />
        </span>
        <StatusPill tone="default">{suggestion.durationLabel}</StatusPill>
      </div>
      <h3 className="mt-5 font-sans text-headline-sm text-on-surface">{suggestion.title}</h3>
      <p className="mt-3 flex-1 text-body-sm text-muted">{suggestion.description}</p>
      <Link
        href={suggestion.href}
        className="group mt-6 inline-flex min-h-11 items-center justify-between gap-3 border-t border-secondary/10 pt-3 text-body-sm font-medium text-on-surface"
      >
        <span className="underline decoration-secondary/30 underline-offset-4 group-hover:decoration-secondary">
          {suggestion.ctaLabel}
        </span>
        <ArrowRight
          className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    </article>
  );
}

function SuggestionsSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-3" role="status" aria-label="Loading suggestions">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="rounded-md border border-secondary/10 bg-neutral p-5">
          <div className="flex items-center justify-between">
            <Skeleton className="size-10 rounded-full" />
            <Skeleton className="h-7 w-20 rounded-full" />
          </div>
          <Skeleton className="mt-6 h-7 w-11/12" />
          <Skeleton className="mt-2 h-7 w-2/3" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-5/6" />
          <Skeleton className="mt-8 h-4 w-32" />
        </div>
      ))}
    </div>
  );
}

export function HomeView() {
  const [mood, setMood] = useState<MoodId | null>(null);

  const moodsRequest = useAsyncData(
    useCallback((signal: AbortSignal) => wellbeingService.getMoods(signal), []),
  );
  const quickActionsRequest = useAsyncData(
    useCallback((signal: AbortSignal) => homeService.getQuickActions(signal), []),
  );
  const suggestionsRequest = useAsyncData(
    useCallback((signal: AbortSignal) => homeService.getSuggestions(mood, signal), [mood]),
  );

  const selectedMood = moodsRequest.data?.find((option) => option.id === mood);
  const suggestions = suggestionsRequest.data;

  const suggestionTitle = selectedMood
    ? `A few next steps for a ${selectedMood.label.toLowerCase()} day`
    : "A few gentle next steps for today";
  const suggestionCopy = selectedMood
    ? MOOD_SUGGESTION_COPY[selectedMood.id]
    : DEFAULT_SUGGESTION_COPY;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 md:space-y-12">
      <PageIntro
        eyebrow="Home"
        title="How are you arriving today?"
        description="No streak to keep and nothing to prove. Start with a quick check-in, or go straight to what would help right now."
      />

      <MoodCheckIn
        moods={moodsRequest.data}
        status={moodsRequest.status}
        selectedMood={selectedMood}
        onSelect={setMood}
        onRetry={moodsRequest.reload}
      />

      {/* Quick actions */}
      <section aria-labelledby="quick-actions-title">
        <SectionHeading
          id="quick-actions-title"
          eyebrow="Quick actions"
          title="What would meet you where you are?"
        />
        <div className="mt-6">
          {quickActionsRequest.status === "loading" && !quickActionsRequest.data && (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" role="status" aria-label="Loading quick actions">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="rounded-md border border-secondary/10 bg-surface p-5">
                  <Skeleton className="size-11 rounded-full" />
                  <Skeleton className="mt-5 h-6 w-3/4" />
                  <Skeleton className="mt-3 h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-4/5" />
                </div>
              ))}
            </div>
          )}

          {quickActionsRequest.status === "error" && (
            <ErrorState
              title="Quick actions didn't load."
              description="The demo service may have hiccuped. Try again, or use the navigation to open a space directly."
              onRetry={quickActionsRequest.reload}
            />
          )}

          {quickActionsRequest.data && quickActionsRequest.status === "success" && (
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {quickActionsRequest.data.map((action) => {
                const Icon = QUICK_ACTION_ICONS[action.icon];
                return (
                  <li key={action.id} className="h-full">
                    <Link
                      href={action.href}
                      className="group flex h-full flex-col rounded-md border border-secondary/15 bg-surface p-5 transition-[border-color,background-color] duration-200 hover:border-secondary/40 hover:bg-neutral"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className="grid size-11 place-items-center rounded-full border border-secondary/15 bg-neutral text-on-surface"
                          aria-hidden="true"
                        >
                          <Icon className="size-5" />
                        </span>
                        <ArrowRight
                          className="mt-1 size-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-on-surface"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-5 font-sans text-[1.25rem] leading-snug font-medium text-on-surface">
                        {action.label}
                      </h3>
                      <p className="mt-2 text-body-sm text-muted">{action.description}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* Today's suggestions */}
      <section aria-labelledby="suggestions-title">
        <SectionHeading
          id="suggestions-title"
          eyebrow={selectedMood ? `Today · For feeling ${selectedMood.label.toLowerCase()}` : "Today"}
          title={suggestionTitle}
          description={suggestionCopy}
        />
        <p className="sr-only" role="status" aria-live="polite">
          {suggestionsRequest.status === "loading"
            ? "Updating suggestions."
            : selectedMood
              ? `Suggestions updated for feeling ${selectedMood.label.toLowerCase()}.`
              : ""}
        </p>

        <div className="mt-6">
          {suggestionsRequest.status === "loading" && <SuggestionsSkeleton />}

          {suggestionsRequest.status === "error" && (
            <ErrorState
              title="Today's suggestions didn't load."
              description="It's not something you did. Try again, or pick any card in Quick actions above."
              onRetry={suggestionsRequest.reload}
            />
          )}

          {suggestionsRequest.status === "success" && suggestions && (
            <div key={mood ?? "default"} className="step-in grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {suggestions.map((suggestion) => (
                <SuggestionCard key={suggestion.id} suggestion={suggestion} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Privacy reminder */}
      <section
        aria-label="Privacy reminder"
        className="flex flex-col gap-4 rounded-md border border-secondary/12 bg-surface p-5 sm:flex-row sm:items-center sm:justify-between md:px-6"
      >
        <div className="flex items-start gap-3">
          <span
            className="grid size-10 shrink-0 place-items-center rounded-full border border-secondary/15 bg-neutral text-on-surface"
            aria-hidden="true"
          >
            <LockKeyhole className="size-[1.125rem]" />
          </span>
          <div>
            <h2 className="font-sans text-[1.125rem] leading-snug font-medium text-on-surface">
              This check-in is yours for the moment.
            </h2>
            <p className="mt-1 max-w-2xl text-body-sm text-muted">
              Your mood choice stays in memory on this device and clears when you reload. No
              account, no history, no tracking.
            </p>
          </div>
        </div>
        <Link
          href="/privacy"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start text-body-sm font-medium text-on-surface underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary sm:self-center"
        >
          Privacy &amp; about
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
