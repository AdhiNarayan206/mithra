import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Wind,
} from "lucide-react";
import { MithraStage } from "@/components/companion/MithraStage";
import { LandingCompanionDemo } from "@/components/landing/LandingCompanionDemo";
import { HelplineCard } from "@/components/safety/HelplineCard";
import { buttonClasses, ButtonLink } from "@/components/ui/button";
import { HELPLINES, SHORT_AI_NOTE } from "@/lib/constants/site";

const HERO_POINTS = ["No streaks or scores", "Chats clear on reload", "Not a therapist"];

const HELP_CARDS = [
  {
    number: "01",
    eyebrow: "Chat",
    title: "Talk it through",
    description: "Say it messy. Mithra listens and asks one gentle question when it helps.",
    icon: MessageCircle,
    links: [{ href: "/chat", label: "Start talking" }],
  },
  {
    number: "02",
    eyebrow: "Wellbeing & Relief",
    title: "Steady yourself",
    description:
      "Short reads by mood or topic, plus breathing, grounding, a focus timer and a quick “let it drift” pause.",
    icon: Wind,
    links: [
      { href: "/wellbeing", label: "Open Wellbeing Space" },
      { href: "/relief", label: "Find a calming tool" },
    ],
  },
  {
    number: "03",
    eyebrow: "Resources & Support",
    title: "Find the right help",
    description: "Practical guides, sample counsellor profiles and a simple appointment request.",
    icon: HeartHandshake,
    links: [
      { href: "/resources", label: "Browse resources" },
      { href: "/support", label: "Visit Support Connect" },
    ],
  },
] as const;

const SAFETY_POINTS = [
  "Mithra is an AI, always.",
  "No diagnosis, no replacement for a real counsellor.",
  "No streaks, scores or guilt trips.",
  "Crisis messages get real helplines first, not a normal reply.",
];

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="container-page pt-10 pb-14 md:pt-14 md:pb-16 lg:pt-12 lg:pb-16 xl:pb-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 xl:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              For college students · An AI companion
            </p>
            <h1 className="mt-5 font-sans text-headline-display text-on-surface">
              A calmer way through college life.
            </h1>
            <p className="mt-6 max-w-xl text-body-lg text-muted">
              Exams, friendships, sleep, the future. Mithra is a small AI companion for all of it.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink
                href="/chat"
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                className="w-full sm:w-auto"
              >
                Start talking
              </ButtonLink>
              <ButtonLink href="#how-it-helps" variant="secondary" className="w-full sm:w-auto">
                See how it helps
              </ButtonLink>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {HERO_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2 text-body-sm text-muted">
                  <span
                    className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                    aria-hidden="true"
                  >
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise-in">
            <LandingCompanionDemo />
          </div>
        </div>
      </section>

      {/* How it helps */}
      <section id="how-it-helps" aria-labelledby="how-it-helps-title" className="container-page py-12 md:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow">How it helps</p>
          <h2 id="how-it-helps-title" className="mt-3 font-sans text-headline-lg text-on-surface">
            Built for the in-between moments of student life.
          </h2>
          <p className="mt-4 max-w-2xl text-body-md text-muted md:text-body-lg">
            Start with whichever door feels easiest.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {HELP_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.number}
                className="flex h-full flex-col rounded-md border border-secondary/15 bg-neutral p-5 md:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="grid size-11 place-items-center rounded-full border border-secondary/15 bg-surface text-on-surface"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="font-sans text-label-sm tracking-[0.06em] text-muted">
                    {card.number}
                  </span>
                </div>
                <p className="eyebrow mt-6">{card.eyebrow}</p>
                <h3 className="mt-2 font-sans text-headline-sm text-on-surface">{card.title}</h3>
                <p className="mt-3 text-body-sm text-muted">{card.description}</p>

                <div className="mt-6 flex flex-col gap-2 border-t border-secondary/10 pt-4">
                  {card.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group inline-flex min-h-11 items-center justify-between gap-3 text-body-sm font-medium text-on-surface"
                    >
                      <span className="underline decoration-secondary/30 underline-offset-4 group-hover:decoration-secondary">
                        {link.label}
                      </span>
                      <ArrowRight
                        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-md border border-secondary/10 bg-surface px-5 py-4 text-body-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2.5">
            <BookOpen className="mt-0.5 size-4 shrink-0 text-on-surface" aria-hidden="true" />
            <span>Reads, practices, counsellors and college contacts here are sample content.
            The helplines are real.</span>
          </p>
          <Link
            href="/privacy"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-medium text-on-surface underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
          >
            Why that matters
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Safety & honesty */}
      <section id="safety" aria-labelledby="safety-title" className="container-page pb-12 md:pb-20 lg:pb-24">
        <div className="dark-surface rounded-xl bg-secondary px-5 py-8 text-neutral md:px-10 md:py-12 lg:px-14 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                Safety &amp; honesty
              </p>
              <h2 id="safety-title" className="mt-3 font-sans text-headline-lg text-neutral">
                Warm, not a know-it-all.
              </h2>
              <p className="mt-4 max-w-xl text-body-md text-neutral/80">
                Clear about what it is, what it can&apos;t do, and when a person should help.
              </p>

              <ul className="mt-7 space-y-4">
                {SAFETY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-body-sm text-neutral/90">
                    <span
                      className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
                      aria-hidden="true"
                    >
                      <Check className="size-3" strokeWidth={2.5} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/privacy"
                className="group mt-7 inline-flex min-h-11 items-center gap-2 text-body-sm font-medium text-neutral underline decoration-neutral/35 underline-offset-4 hover:decoration-primary"
              >
                Privacy &amp; limits
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="rounded-lg border border-neutral/15 bg-neutral/[0.04] p-4 md:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-headline-sm text-neutral">If you need someone now</h3>
                  <p className="mt-2 text-body-sm text-neutral/75">
                    Both numbers are real, free and available 24/7.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <HelplineCard helpline={HELPLINES.teleManas} onDark />
                <HelplineCard helpline={HELPLINES.emergency} onDark />
              </div>

              <p className="mt-4 text-body-sm text-neutral/65">{SHORT_AI_NOTE}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="closing-title" className="container-page pb-16 md:pb-24">
        <div className="grid items-center gap-8 rounded-xl border border-secondary/10 bg-surface px-5 py-10 md:px-10 md:py-12 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-10 lg:px-14">
          <div className="flex justify-center lg:justify-start">
            <div className="w-[8.75rem] sm:w-[10rem]">
              <MithraStage state="idle" variant="cta" interactive>
                <p className="pointer-events-none absolute top-2 left-2.5 z-[2] flex items-center gap-1.5 font-sans text-[0.5625rem] leading-3 font-semibold tracking-[0.09em] text-neutral/80 uppercase">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  Awake
                </p>
              </MithraStage>
            </div>
          </div>
          <div className="text-center lg:text-left">
            <p className="eyebrow">No right way to start</p>
            <h2 id="closing-title" className="mt-3 font-sans text-headline-lg text-on-surface">
              You don&apos;t have to have the right words.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-body-md text-muted lg:mx-0">
              Say one true thing in Chat, or start with a quick mood check-in on Home. Stop
              whenever you like.
            </p>
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:flex-col lg:items-stretch">
            <Link
              href="/chat"
              className={buttonClasses({
                className: "min-h-[64px] py-4 md:min-h-[74px] md:py-5",
              })}
            >
              <span>Start talking</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/home"
              className={buttonClasses({
                variant: "secondary",
                className: "min-h-[56px] py-3.5 text-label-sm md:py-4",
              })}
            >
              <span>Open Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
