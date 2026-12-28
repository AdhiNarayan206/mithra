"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Info,
  MessageCircle,
} from "lucide-react";
import { MithraCompanion } from "@/components/companion/MithraCompanion";
import { SampleBadge } from "@/components/safety/SampleBadge";
import { ButtonLink } from "@/components/ui/button";
import { ReadingToggle } from "@/components/ui/reading-toggle";
import { StatusPill } from "@/components/ui/status-pill";
import { cn, minutesLabel } from "@/lib/utils";
import { RESOURCE_CATEGORIES, RESOURCE_KINDS } from "@/services";
import type { ResourceCategory, ResourceItem, ResourceKind } from "@/services/types";

const CATEGORY_LABELS: Record<ResourceCategory, string> = Object.fromEntries(
  RESOURCE_CATEGORIES.map((option) => [option.id, option.label]),
) as Record<ResourceCategory, string>;

const KIND_LABELS: Record<ResourceKind, string> = Object.fromEntries(
  RESOURCE_KINDS.map((option) => [option.id, option.label]),
) as Record<ResourceKind, string>;

export function ResourceDetail({ item }: { item: ResourceItem }) {
  const [comfort, setComfort] = useState(false);

  return (
    <div className="mx-auto w-full max-w-5xl" data-reading={comfort ? "comfort" : "default"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/resources"
          className="inline-flex min-h-11 items-center gap-2 font-sans text-label-sm tracking-[0.05em] text-on-surface uppercase underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Resources
        </Link>
        <ReadingToggle comfort={comfort} onChange={setComfort} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-10">
        <article aria-labelledby="resource-title" className="min-w-0">
          <header className="border-b border-secondary/12 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center rounded-full border px-2.5 py-1 font-sans text-[0.6875rem] leading-4 tracking-[0.06em] uppercase",
                  "border-primary/70 bg-primary/15 text-on-surface",
                )}
              >
                {CATEGORY_LABELS[item.category]}
              </span>
              <StatusPill tone="default">{KIND_LABELS[item.kind]}</StatusPill>
              <SampleBadge label="Sample resource" />
              <span className="font-sans text-label-sm tracking-[0.03em] text-muted">
                {minutesLabel(item.readMinutes)} read
              </span>
            </div>
            <h1 id="resource-title" className="mt-5 font-sans text-headline-lg text-on-surface">
              {item.title}
            </h1>
            <p className="mt-4 text-body-lg text-muted">{item.summary}</p>
            <p className="mt-4 font-sans text-[0.6875rem] tracking-[0.05em] text-muted uppercase">
              {item.updatedLabel}
            </p>
          </header>

          <div className="mt-8 space-y-9">
            {item.sections.map((section, index) => (
              <section key={section.heading ?? index} className="reading-prose">
                {section.heading && (
                  <h2 className="mb-3 font-sans text-headline-sm font-medium text-on-surface">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className={section.paragraphs ? "mt-4 space-y-3" : "space-y-3"}>
                    {section.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 32)} className="flex gap-3">
                        <span
                          className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-on-surface"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-md border border-secondary/15 bg-surface p-5">
            <div className="flex items-start gap-3">
              <span
                className="grid size-9 shrink-0 place-items-center rounded-full border border-secondary/15 bg-neutral text-on-surface"
                aria-hidden="true"
              >
                <Info className="size-4" />
              </span>
              <div>
                <p className="font-sans text-label-sm tracking-[0.05em] text-muted uppercase">
                  About this resource
                </p>
                <p className="mt-1.5 text-body-sm text-muted">{item.sourceNote}</p>
                <p className="mt-2 text-body-sm text-muted">
                  For real deadlines, policies or office hours, check your course handbook or ask
                  your department directly.
                </p>
              </div>
            </div>
          </div>

          {item.tags.length > 0 && (
            <div className="mt-6">
              <p className="eyebrow">Topics in this resource</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-secondary/15 bg-surface px-3 py-1.5 font-sans text-label-sm text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24" aria-label="Things to do next">
          <div className="dark-surface rounded-lg bg-secondary p-5 text-neutral">
            <MithraCompanion state="listening" size="md" tone="light" />
            <h2 className="mt-2 font-sans text-headline-sm text-neutral">
              Want help making this fit your week?
            </h2>
            <p className="mt-2 text-body-sm text-neutral/75">
              Mithra can talk it through with you and suggest a small first step.
            </p>
            <ButtonLink
              href={`/chat?q=${encodeURIComponent(item.chatPrompt)}`}
              variant="on-dark"
              fullWidth
              leftIcon={<MessageCircle className="size-4" aria-hidden="true" />}
              className="mt-4 min-h-[56px] px-5 py-3.5 text-label-sm"
            >
              Ask Mithra
            </ButtonLink>
          </div>

          <div className="rounded-md border border-secondary/15 bg-surface p-5">
            <p className="eyebrow flex items-center gap-2">
              <BookOpen className="size-3.5" aria-hidden="true" />
              More in {CATEGORY_LABELS[item.category]}
            </p>
            <Link
              href={`/resources?category=${item.category}`}
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-body-sm font-medium text-on-surface underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
            >
              Browse {CATEGORY_LABELS[item.category].toLowerCase()} resources
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-md border border-secondary/12 bg-neutral p-5">
            <div className="flex items-center gap-2.5">
              <span
                className="grid size-9 place-items-center rounded-full border border-secondary/15 bg-surface text-on-surface"
                aria-hidden="true"
              >
                <HeartHandshake className="size-4" />
              </span>
              <p className="font-sans text-[1.125rem] leading-snug font-medium text-on-surface">
                Need a person?
              </p>
            </div>
            <p className="mt-3 text-body-sm text-muted">
              Support Connect has sample counsellor profiles and a simple appointment request form.
            </p>
            <Link
              href="/support"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-body-sm font-medium text-on-surface underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
            >
              Open Support Connect
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
