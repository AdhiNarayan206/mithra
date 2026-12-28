"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import { MithraCompanion } from "@/components/companion/MithraCompanion";
import type { CompanionState } from "@/services/types";
import { cn } from "@/lib/utils";

interface DemoPrompt {
  label: string;
  state: "listening" | "thinking" | "calm";
  reply: string;
}

const DEMO_PROMPTS: DemoPrompt[] = [
  {
    label: "Exam stress is taking over.",
    state: "calm",
    reply:
      "That sounds exhausting. Let's shrink it to one page first — what's the next topic you'd look at?",
  },
  {
    label: "I can't switch off at night.",
    state: "calm",
    reply:
      "A busy mind at bedtime is often holding unfinished things. Want to try parking them on paper?",
  },
  {
    label: "I just feel off today.",
    state: "calm",
    reply:
      "You don't need a neat label for it. Would it help more to talk it out, or pause with one slow breath?",
  },
];

/**
 * Landing-only scripted preview of talking with Mithra.
 * Clearly labelled as a sample; real chat lives at /chat.
 */
export function LandingCompanionDemo() {
  const [selected, setSelected] = useState<DemoPrompt | null>(null);
  const [companionState, setCompanionState] = useState<CompanionState>("idle");
  const [reply, setReply] = useState<string | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reduceMotion = useReducedMotion();

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  function choosePrompt(prompt: DemoPrompt) {
    clearTimers();
    setSelected(prompt);
    setReply(null);
    setCompanionState("listening");

    timers.current.push(
      setTimeout(() => setCompanionState("thinking"), reduceMotion ? 180 : 700),
    );
    timers.current.push(
      setTimeout(
        () => {
          setCompanionState(prompt.state);
          setReply(prompt.reply);
        },
        reduceMotion ? 420 : 1750,
      ),
    );
  }

  const statusLabel = reply
    ? "Here with you"
    : companionState === "listening"
      ? "Listening…"
      : companionState === "thinking"
        ? "Thinking…"
        : "Ready when you are";

  return (
    <div className="dark-surface relative overflow-hidden rounded-lg bg-secondary p-5 text-neutral md:p-8">
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full border border-neutral/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 -right-10 size-44 rounded-full border border-neutral/10"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 font-mono text-label-sm tracking-[0.06em] text-neutral/75 uppercase">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          A sample moment with Mithra
        </p>
        <span className="rounded-full border border-neutral/20 px-3 py-1 font-mono text-[0.6875rem] tracking-[0.06em] text-neutral/70 uppercase">
          Scripted demo
        </span>
      </div>

      <div className="relative mt-2 flex flex-col items-center md:mt-4">
        <div className="relative grid place-items-center py-4 md:py-6">
          <span
            className="breathe-ring absolute size-[78%] rounded-full border border-dashed border-neutral/15"
            aria-hidden="true"
          />
          <MithraCompanion state={companionState} size="xl" tone="light" />
        </div>
        <p className="font-mono text-label-sm tracking-[0.06em] text-neutral/70 uppercase" aria-live="polite">
          {statusLabel}
        </p>
      </div>

      <div className="relative mt-5 min-h-[11.5rem] md:min-h-[10.5rem]">
        <div className="flex justify-end">
          <p className="max-w-[88%] rounded-lg rounded-br-sm bg-neutral/10 px-4 py-3 text-body-sm text-neutral">
            {selected ? selected.label : "Hi, I'm Mithra. Pick a thought below and see how it feels to talk it through."}
          </p>
        </div>

        {reply ? (
          <div key={reply} className="rise-in mt-3 flex justify-start">
            <p className="max-w-[92%] rounded-lg rounded-bl-sm border border-neutral/15 bg-neutral/5 px-4 py-3 text-body-sm text-neutral/90">
              {reply}
            </p>
          </div>
        ) : (
          <p className="mt-3 pl-1 text-body-sm text-neutral/55" aria-live="polite">
            {companionState === "listening"
              ? "Mithra leans in…"
              : companionState === "thinking"
                ? "Finding a gentle place to start…"
                : ""}
          </p>
        )}
      </div>

      <div className="relative mt-5">
        <p className="flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.06em] text-neutral/60 uppercase">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Try tapping a thought
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sample thoughts to try">
          {DEMO_PROMPTS.map((prompt) => {
            const active = selected?.label === prompt.label;
            return (
              <button
                key={prompt.label}
                type="button"
                aria-pressed={active}
                onClick={() => choosePrompt(prompt)}
                className={cn(
                  "min-h-11 rounded-full border px-4 py-2 text-left font-mono text-label-sm tracking-[0.02em] transition-[background-color,border-color,color] duration-200",
                  active
                    ? "border-primary bg-primary text-on-surface"
                    : "border-neutral/25 text-neutral hover:border-neutral/60 hover:bg-neutral/10",
                )}
              >
                {prompt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
