"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, MessageCircle, Sparkles } from "lucide-react";
import { MithraCompanion } from "@/components/companion/MithraCompanion";
import { SampleBadge } from "@/components/safety/SampleBadge";
import { ButtonLink } from "@/components/ui/button";
import { ReadingToggle } from "@/components/ui/reading-toggle";
import { StatusPill } from "@/components/ui/status-pill";
import { TOPIC_LABELS } from "@/lib/constants/taxonomy";
import { minutesLabel } from "@/lib/utils";
import type { WellbeingItem } from "@/services/types";

export function WellbeingDetail({ item }: { item: WellbeingItem }) {
  const [comfort, setComfort] = useState(false);

  return (
    <div className="mx-auto w-full max-w-5xl" data-reading={comfort ? "comfort" : "default"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/wellbeing"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-label-sm tracking-[0.05em] text-on-surface uppercase underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Wellbeing Space
        </Link>
        <ReadingToggle comfort={comfort} onChange={setComfort} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-10">
        <article aria-labelledby="reading-title" className="min-w-0">
          <header className="border-b border-secondary/12 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill tone="default">{item.kind}</StatusPill>
              <SampleBadge label="Sample reading" />
              <span className="font-mono text-label-sm tracking-[0.03em] text-muted">
                {minutesLabel(item.readMinutes)} read
              </span>
            </div>
            <h1 id="reading-title" className="mt-5 font-sans text-headline-lg text-on-surface">
              {item.title}
            </h1>
            <p className="mt-4 text-body-lg text-muted">{item.summary}</p>
            <p className="mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[0.6875rem] tracking-[0.05em] text-muted uppercase">
              {item.topics.map((topic, index) => (
                <span key={topic}>
                  {index > 0 && <span aria-hidden="true"> · </span>}
                  {TOPIC_LABELS[topic]}
                </span>
              ))}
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
                        <span className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-on-surface" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-md border border-secondary/12 bg-surface p-5">
            <div className="flex items-start gap-3">
              <span
                className="grid size-9 shrink-0 place-items-center rounded-full border border-secondary/15 bg-neutral text-on-surface"
                aria-hidden="true"
              >
                <BookOpen className="size-4" />
              </span>
              <div>
                <p className="font-mono text-label-sm tracking-[0.05em] text-muted uppercase">
                  About this reading
                </p>
                <p className="mt-1.5 text-body-sm text-muted">
                  This is sample content written for the Mithra demo. It is not clinical advice, a
                  diagnosis or a real published source. If something here stays heavy for weeks or
                  gets in the way of daily life, talking to a qualified professional can help.
                </p>
              </div>
            </div>
          </div>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24" aria-label="Things to do next">
          {item.tryThis && (
            <div className="rounded-lg border border-secondary/15 bg-surface p-5">
              <p className="eyebrow flex items-center gap-2">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Try this next
              </p>
              <p className="mt-2 text-body-sm text-muted">
                A small thing to do after reading, if you feel like it.
              </p>
              <ButtonLink
                href={item.tryThis.href}
                fullWidth
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                className="mt-4 min-h-[56px] px-5 py-3.5 text-label-sm"
              >
                {item.tryThis.label}
              </ButtonLink>
            </div>
          )}

          <div className="dark-surface rounded-lg bg-secondary p-5 text-neutral">
            <MithraCompanion state="listening" size="md" tone="light" />
            <h2 className="mt-2 font-sans text-headline-sm text-neutral">Want to talk it through?</h2>
            <p className="mt-2 text-body-sm text-neutral/75">
              Mithra can help you connect this to what&apos;s actually going on for you.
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

          <div className="rounded-md border border-secondary/12 bg-neutral p-5">
            <p className="eyebrow">Need a person?</p>
            <p className="mt-2 text-body-sm text-muted">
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
