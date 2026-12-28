"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  HeartHandshake,
  LockKeyhole,
  Minus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HelplineCard } from "@/components/safety/HelplineCard";
import { ButtonLink } from "@/components/ui/button";
import { ReadingToggle } from "@/components/ui/reading-toggle";
import { AI_DISCLAIMER, HELPLINES } from "@/lib/constants/site";

const TOC = [
  { id: "stored", label: "What's kept in memory" },
  { id: "not-stored", label: "What isn't collected" },
  { id: "limits", label: "Limits of the AI" },
  { id: "sample-data", label: "Sample vs real" },
  { id: "urgent-help", label: "Urgent help" },
  { id: "accessibility", label: "Accessibility" },
  { id: "about", label: "About Mithra" },
] as const;

const STORED_ITEMS = [
  {
    title: "Chat with Mithra",
    detail:
      "The messages you send and Mithra's replies stay in the page's memory while the tab is open. Reloading or closing the tab clears them. There is no chat history to reopen.",
  },
  {
    title: "Mood check-in on Home",
    detail:
      "Which mood you tapped is held in memory to shape today's suggestions and Mithra's expression. It is not saved as a diary or tracked over time.",
  },
  {
    title: "Notes in Stress Relief",
    detail:
      "Grounding jottings, the one thing you name for the focus timer, and the line you type in “Let it drift” stay in memory only. They are never sent or kept after reload.",
  },
  {
    title: "Sample appointment request",
    detail:
      "Support Connect keeps the latest sample request in memory so you can see a confirmation and status while moving around the app. Reloading clears it, and nothing is sent to anyone.",
  },
] as const;

const NOT_COLLECTED = [
  "No account, sign-up, password or profile.",
  "No chat transcripts, mood history or appointment requests saved to a database.",
  "No localStorage, sessionStorage or cookies used for your personal content.",
  "No analytics, advertising pixels, fingerprinting or third-party trackers.",
  "No calls from your browser to an AI provider, counsellor, college or booking system — every response in this demo comes from local sample data.",
] as const;

const AI_CAN = [
  "Listen and help you put a tangled feeling into words.",
  "Offer one small, optional next step — a practice, a read or a conversation to continue.",
  "Share sample readings and resources, clearly marked as sample data.",
  "Point you towards real helplines and the sample Support Connect flow when a person may help.",
] as const;

const AI_CANNOT = [
  "Diagnose a mental health condition, prescribe or provide treatment.",
  "Be a therapist, doctor, crisis responder or emergency service.",
  "Know you beyond what you type in this tab, remember past chats, or notice if you stop replying.",
  "Guarantee that its replies are accurate, complete or right for your situation.",
  "Contact a counsellor, book an appointment, or alert anyone on your behalf.",
  "Keep you safe on its own. In this demo, crisis support relies on a simple keyword placeholder.",
] as const;

const SAMPLE_DATA_ITEMS = [
  "All 13 Wellbeing Space readings and their “try this” links.",
  "All 13 Resources guides, checklists, templates and toolkits, including their policies and scripts.",
  "All 4 counsellor profiles — names, roles, languages, focus areas, approaches and availability are invented.",
  "All 6 appointment time slots, the sample confirmation and any reference like MIT-SAMPLE-0000.",
  "Mithra's chat replies, clarifying questions, suggested replies, sources and next steps.",
  "Any college office, staff member, email address or phone number — none are real.",
] as const;

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 border-t border-secondary/12 pt-9 first:border-t-0 first:pt-0"
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={`${id}-title`}
        className="mt-2.5 font-sans text-headline-md text-on-surface"
      >
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reading-prose max-w-3xl ${className}`}>{children}</div>;
}

function DotList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-on-surface"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PrivacyContent() {
  const [comfort, setComfort] = useState(false);

  return (
    <div className="container-page pt-10 pb-16 md:pt-16 md:pb-24" data-reading={comfort ? "comfort" : "default"}>
      {/* Header */}
      <header className="max-w-4xl">
        <p className="eyebrow flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          Privacy &amp; About
        </p>
        <h1 className="mt-4 max-w-3xl font-sans text-headline-lg text-on-surface">
          Clear about what Mithra is — and isn&apos;t.
        </h1>
        <p className="mt-5 max-w-2xl text-body-lg text-muted">
          Mithra is an AI companion for college students. It keeps personal things in memory only,
          labels every sample counsellor, reading and resource, and puts real helplines first when
          they matter. Here is the plain-language version.
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <ReadingToggle comfort={comfort} onChange={setComfort} className="self-start" />
          <p className="text-body-sm text-muted">
            Switch long paragraphs to Geist Sans at 18px. Your choice resets on reload.
          </p>
        </div>
      </header>

      {/* Summary strip */}
      <ul className="mt-8 grid gap-3 sm:grid-cols-3" aria-label="Privacy and safety summary">
        {[
          { icon: LockKeyhole, text: "Personal things stay in memory only" },
          { icon: Sparkles, text: "Nothing is saved after you reload" },
          { icon: ShieldCheck, text: "Not a therapist or an emergency service" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.text}
              className="flex items-start gap-3 rounded-md border border-secondary/12 bg-surface px-4 py-3.5 text-body-sm text-on-surface"
            >
              <span
                className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                aria-hidden="true"
              >
                <Icon className="size-4" />
              </span>
              <span className="pt-1">{item.text}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
        {/* Table of contents */}
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">On this page</p>
          <ul className="mt-3 grid grid-cols-1 gap-0.5 min-[420px]:grid-cols-2 lg:grid-cols-1">
            {TOC.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="group flex min-h-11 items-center gap-2.5 rounded-sm py-2 text-body-sm text-muted transition-colors duration-200 hover:text-on-surface"
                >
                  <span className="font-sans text-[0.6875rem] tabular-nums text-muted" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="underline decoration-secondary/20 underline-offset-4 group-hover:decoration-secondary">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 hidden rounded-md border border-secondary/12 bg-surface p-4 lg:block">
            <p className="text-body-sm text-muted">
              Need someone now? The Urgent help button is always in the header — or call{" "}
              <a href={HELPLINES.teleManas.tel} className="text-link font-semibold text-on-surface">
                14416
              </a>
              .
            </p>
          </div>
        </nav>

        {/* Content */}
        <div className="min-w-0 max-w-3xl space-y-10">
          <Section id="stored" eyebrow="01 · Memory only" title="What's kept while you use Mithra">
            <Prose className="space-y-4">
              <p>
                This demo is built so that the most personal things you type never leave the tab.
                There is no database behind it and no account to log in to. Everything below lives
                in your browser&apos;s memory for this visit and disappears when you reload or
                close the tab.
              </p>
            </Prose>

            <ul className="mt-6 space-y-3">
              {STORED_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="rounded-md border border-secondary/12 bg-surface p-4 md:p-5"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                      aria-hidden="true"
                    >
                      <Check className="size-4" strokeWidth={2.5} />
                    </span>
                    <div>
                      <h3 className="font-sans text-[1.125rem] leading-snug font-medium text-on-surface">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-body-sm text-muted">{item.detail}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-start gap-3 rounded-md border border-dashed border-secondary/25 bg-neutral px-4 py-3.5">
              <Eye className="mt-0.5 size-4 shrink-0 text-on-surface" aria-hidden="true" />
              <p className="text-body-sm text-muted">
                Like most websites, whoever hosts these pages may keep standard server request logs
                (such as IP address, time and page requested). That is separate from what you type
                into Mithra, which this demo never sends to a server.
              </p>
            </div>
          </Section>

          <Section id="not-stored" eyebrow="02 · Privacy by default" title="What this demo doesn't collect">
            <Prose>
              <p>
                Privacy here isn&apos;t a setting you have to find. It is simply how the demo is
                put together. These are things Mithra does <strong>not</strong> do:
              </p>
            </Prose>
            <ul className="mt-5 space-y-3">
              {NOT_COLLECTED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-body-md text-on-surface">
                  <span
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-secondary/20 bg-neutral text-on-surface"
                    aria-hidden="true"
                  >
                    <Minus className="size-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Prose className="mt-5">
              <p>
                If Mithra is ever connected to a real backend, AI provider or counselling service,
                this page must be rewritten before anyone uses it. A real service would need a
                lawful basis, clear consent, retention limits, security and a way to exercise your
                rights.
              </p>
            </Prose>
          </Section>

          <Section id="limits" eyebrow="03 · Honesty" title="The limits of the AI">
            <Prose className="space-y-4">
              <p>
                <strong>{AI_DISCLAIMER}</strong> Mithra is a helpful place to start thinking and
                talking. It is not a qualified professional and it cannot take responsibility for
                your care.
              </p>
            </Prose>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-secondary/15 bg-surface p-5">
                <p className="eyebrow">What Mithra can do</p>
                <ul className="mt-3 space-y-3">
                  {AI_CAN.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-body-sm text-on-surface">
                      <span
                        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                        aria-hidden="true"
                      >
                        <Check className="size-3" strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="dark-surface rounded-lg bg-secondary p-5 text-neutral">
                <p className="eyebrow">What Mithra can&apos;t do</p>
                <ul className="mt-3 space-y-3">
                  {AI_CANNOT.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-body-sm text-neutral/90">
                      <span
                        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-neutral/30 text-neutral"
                        aria-hidden="true"
                      >
                        <Minus className="size-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 rounded-md border-2 border-primary bg-surface p-5">
              <div className="flex items-start gap-3.5">
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                  aria-hidden="true"
                >
                  <ShieldCheck className="size-5" />
                </span>
                <div>
                  <h3 className="font-sans text-[1.125rem] leading-snug font-medium text-on-surface">
                    Crisis support in this demo is a keyword placeholder
                  </h3>
                  <Prose className="mt-2">
                    <p>
                      If a chat message contains certain crisis-related words, the normal AI reply
                      is replaced by a calm panel with Tele-MANAS <strong>14416</strong> and{" "}
                      <strong>112</strong>. That check uses simple keyword matching, clearly marked
                      in the code as a demo placeholder. It can miss indirect or coded messages, and
                      it can trigger when you are not in crisis. It is not a safety guarantee. A
                      real deployment needs clinically reviewed risk handling, human escalation
                      pathways, and legal and privacy review.
                    </p>
                  </Prose>
                </div>
              </div>
            </div>
          </Section>

          <Section id="sample-data" eyebrow="04 · Sample vs real" title="What's sample data — and what's real">
            <Prose>
              <p>
                Most of the content in Mithra is invented so the demo can be explored safely. Where
                something is sample, it is labelled <strong>Sample</strong> on the card, page or
                reply it appears on.
              </p>
            </Prose>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border-2 border-primary bg-surface p-5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-neutral"
                    aria-hidden="true"
                  >
                    <HeartHandshake className="size-4" />
                  </span>
                  <h3 className="font-sans text-[1.25rem] leading-snug font-medium text-on-surface">
                    Real
                  </h3>
                </div>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start gap-3 text-body-sm text-on-surface">
                    <span
                      className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                      aria-hidden="true"
                    >
                      <Check className="size-3" strokeWidth={2.5} />
                    </span>
                    <span>
                      <strong className="font-semibold">Tele-MANAS · 14416</strong> — India&apos;s
                      national mental health helpline. Free, confidential and available 24/7. You
                      don&apos;t have to be in immediate danger to call.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-body-sm text-on-surface">
                    <span
                      className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                      aria-hidden="true"
                    >
                      <Check className="size-3" strokeWidth={2.5} />
                    </span>
                    <span>
                      <strong className="font-semibold">Emergency services · 112</strong> — if you
                      or someone else is in immediate danger.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-body-sm text-on-surface">
                    <span
                      className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                      aria-hidden="true"
                    >
                      <Check className="size-3" strokeWidth={2.5} />
                    </span>
                    <span>
                      The <strong className="font-semibold">Urgent help</strong> button in every
                      header, which opens these contacts.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-secondary/15 bg-neutral p-5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-secondary/20 bg-surface text-on-surface"
                    aria-hidden="true"
                  >
                    <Sparkles className="size-4" />
                  </span>
                  <h3 className="font-sans text-[1.25rem] leading-snug font-medium text-on-surface">
                    Sample data
                  </h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {SAMPLE_DATA_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-body-sm text-muted">
                      <span
                        className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-on-surface"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Prose className="mt-5">
              <p>
                Any resemblance between a sample counsellor or college contact and a real person or
                office is coincidental. Don&apos;t use sample details to try to book, email or call
                anyone. For real support at your college, use contact details from your own
                institution.
              </p>
            </Prose>
          </Section>

          <Section id="urgent-help" eyebrow="05 · If you need someone now" title="Real helplines, not sample data">
            <Prose className="space-y-4">
              <p>
                You don&apos;t have to be in immediate danger to reach out. If things feel too heavy
                to hold alone, or you&apos;re worried about a friend, these numbers are answered by
                real people.
              </p>
            </Prose>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <HelplineCard helpline={HELPLINES.teleManas} />
              <HelplineCard helpline={HELPLINES.emergency} />
            </div>

            <Prose className="mt-5 space-y-4">
              <p>
                The <strong>Urgent help</strong> button in the header opens the same two contacts
                from any page. If you are outside India, use your local emergency number or a local
                crisis line. If you are worried about a friend, staying with them and helping them
                contact emergency services or a trusted adult can matter more than finding the
                perfect words.
              </p>
              <p>
                Outside India?{" "}
                <a
                  href="https://findahelpline.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-on-surface"
                >
                  Find A Helpline
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>{" "}
                lists free, verified crisis helplines in more than 175 countries.
              </p>
            </Prose>
          </Section>

          <Section id="accessibility" eyebrow="06 · For every body" title="Accessibility commitments">
            <Prose className="space-y-4">
              <p>
                Mithra is meant to feel calm and be usable by as many people as possible. These are
                the choices built into this demo:
              </p>
            </Prose>
            <DotList
              className="mt-4 text-body-md text-on-surface"
              items={[
                "Every page works by keyboard, with a visible 2px focus ring and a “Skip to main content” link.",
                "Interactive controls have at least a 44px touch target. Static labels can stay compact.",
                "Colour is never the only signal. Orange is used as a fill or indicator with dark text on top — never as small text on paper.",
                "Body text stays at 16px or larger on mobile, and long reads can switch to Geist Sans at 18px with the Comfort reading toggle.",
                "When “reduce motion” is set in your device, non-essential animation stops and breathing cues rely on words and numbers rather than movement alone.",
                "Mithra's state, new replies, loading, errors and form messages are announced to screen readers without moving focus unexpectedly.",
                "Layouts are built mobile-first and checked at 360px, 768px, 1024px and 1440px wide.",
              ]}
            />
            <Prose className="mt-5">
              <p>
                <strong>Known limits.</strong> Automated checks and viewport tests cannot replace
                testing with people who use assistive technology every day. This demo has not been
                clinically, legally or accessibility-audited by an external body. The crisis check
                is a placeholder, not an accessibility or safety certification.
              </p>
            </Prose>
          </Section>

          <Section id="about" eyebrow="07 · About" title="What Mithra is for">
            <Prose className="space-y-4">
              <p>
                College asks a lot at once: exams, friendships, sleep, money, the future. Mithra is
                a small companion for the in-between moments — someone to talk to when you&apos;re
                not sure who else to bother, a short read when everything feels loud, and a clear
                path to real help when you need a person.
              </p>
              <p>
                It is deliberately not built to keep you hooked. There are no streaks, points,
                badges or guilt for missing a day. You can show up once, do one small thing, or
                close the tab. That counts.
              </p>
              <p>
                This is a frontend demonstration built with Next.js, Tailwind CSS, Motion, Radix
                and Lucide, with sample data behind a typed service layer that a real backend could
                replace later. {AI_DISCLAIMER} Mithra is not affiliated with Tele-MANAS, emergency
                services, or any college or counsellor shown in the sample content.
              </p>
            </Prose>
          </Section>

          {/* Closing */}
          <section
            aria-labelledby="privacy-closing-title"
            className="dark-surface rounded-xl bg-secondary px-5 py-8 text-neutral md:px-8 md:py-10"
          >
            <p className="eyebrow flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              You&apos;re allowed to start small
            </p>
            <h2
              id="privacy-closing-title"
              className="mt-3 max-w-xl font-sans text-headline-md text-neutral"
            >
              You don&apos;t have to hold it all yourself.
            </h2>
            <p className="mt-3 max-w-xl text-body-md text-neutral/80">
              Say one true thing in Chat, do a two-minute check-in on Home, or look at the sample
              counsellor profiles in Support Connect.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href="/chat"
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                className="min-h-[56px] px-6 py-4 text-label-sm"
              >
                Start talking
              </ButtonLink>
              <ButtonLink
                href="/home"
                variant="on-dark"
                className="min-h-[56px] px-6 py-4 text-label-sm"
              >
                Open Home
              </ButtonLink>
            </div>
            <p className="mt-5 text-body-sm text-neutral/65">
              In immediate danger? Call{" "}
              <a
                href={HELPLINES.emergency.tel}
                className="font-semibold text-neutral underline decoration-neutral/35 underline-offset-4 hover:decoration-primary"
              >
                112
              </a>
              . Need to talk to someone? Call Tele-MANAS on{" "}
              <a
                href={HELPLINES.teleManas.tel}
                className="font-semibold text-neutral underline decoration-neutral/35 underline-offset-4 hover:decoration-primary"
              >
                14416
              </a>
              .
            </p>
          </section>

          <p className="text-body-sm text-muted">
            <Link
              href="/"
              className="text-link inline-flex min-h-11 items-center gap-1.5 font-medium text-on-surface"
            >
              Back to the landing page
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
