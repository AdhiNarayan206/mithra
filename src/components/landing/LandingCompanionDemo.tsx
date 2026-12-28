"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { MithraStage } from "@/components/companion/MithraStage";
import type { MithraCharacterState, MithraReaction } from "@/components/companion/MithraCharacter";
import { cn } from "@/lib/utils";

interface DemoPrompt {
  /** Short chip label, mirrored on the /chat starter prompts. */
  label: string;
  /** What the sample message bubble says after tapping the chip. */
  message: string;
  reply: string;
}

type DemoPhase = "awake" | "listening" | "thinking" | "speaking" | "here";

const DEMO_PROMPTS: DemoPrompt[] = [
  {
    label: "Exam stress",
    message: "Exam stress is taking over.",
    reply: "That sounds exhausting. Want to shrink it to one page first?",
  },
  {
    label: "Can't sleep",
    message: "I can't sleep at night.",
    reply: "A busy mind often holds unfinished things. Want to park them on paper?",
  },
  {
    label: "Feeling off",
    message: "I just feel off today.",
    reply: "You don't need a neat label for it. Talk it out, or take one slow breath?",
  },
];

const PHASE_STATE: Record<DemoPhase, MithraCharacterState> = {
  awake: "idle",
  listening: "listening",
  thinking: "thinking",
  speaking: "speaking",
  here: "calm",
};

const PHASE_LABEL: Record<DemoPhase, string> = {
  awake: "Awake",
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Speaking",
  here: "Here with you",
};

const REVEAL_STEP = 3;
const REVEAL_TICK_MS = 26;

/**
 * Landing-only scripted preview of talking with Mithra.
 * Clearly labelled as a sample; real chat lives at /chat.
 */
export function LandingCompanionDemo() {
  const [selected, setSelected] = useState<DemoPrompt | null>(null);
  const [phase, setPhase] = useState<DemoPhase>("awake");
  const [reply, setReply] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(0);
  const [reaction, setReaction] = useState<MithraReaction | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const revealTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduceMotion = useReducedMotion();
  const prefersReduced = reduceMotion === true;

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (revealTimer.current) {
      clearInterval(revealTimer.current);
      revealTimer.current = null;
    }
  };

  useEffect(() => clearTimers, []);

  function choosePrompt(prompt: DemoPrompt) {
    clearTimers();
    setSelected(prompt);
    setReply(null);
    setRevealed(0);
    setPhase("listening");

    if (prefersReduced) {
      timers.current.push(
        setTimeout(() => {
          setReply(prompt.reply);
          setRevealed(prompt.reply.length);
          setPhase("here");
        }, 420),
      );
      return;
    }

    timers.current.push(setTimeout(() => setPhase("thinking"), 520));
    timers.current.push(
      setTimeout(() => {
        setReply(prompt.reply);
        setRevealed(0);
        setPhase("speaking");
        revealTimer.current = setInterval(() => {
          setRevealed((count) => {
            const next = count + REVEAL_STEP;
            if (next >= prompt.reply.length) {
              if (revealTimer.current) {
                clearInterval(revealTimer.current);
                revealTimer.current = null;
              }
              setPhase("here");
              return prompt.reply.length;
            }
            return next;
          });
        }, REVEAL_TICK_MS);
      }, 1180),
    );
  }

  const busy = phase === "listening" || phase === "thinking" || phase === "speaking";
  const status =
    reaction === "held"
      ? "Feels the warmth"
      : reaction === "greet" && !busy
        ? "Happy to see you"
        : PHASE_LABEL[phase];
  const streaming = phase === "speaking" && revealed < (reply?.length ?? 0);

  return (
    <div className="dark-surface relative overflow-hidden rounded-lg bg-secondary p-5 text-neutral md:p-6">
      <div className="relative flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="flex items-center gap-2 font-sans text-label-md font-semibold whitespace-nowrap text-neutral">
          <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          Mithra
        </p>
        <span className="shrink-0 rounded-full border border-neutral/20 px-3 py-1 font-sans text-[0.6875rem] font-semibold tracking-[0.05em] whitespace-nowrap text-neutral/70 uppercase">
          Demo
        </span>
      </div>

      <MithraStage
        state={PHASE_STATE[phase]}
        variant="landing"
        interactive
        wave={phase === "speaking"}
        onReactionChange={setReaction}
        className="mt-3"
      >
        <p className="pointer-events-none absolute top-3 left-3.5 z-[2] flex max-w-[calc(100%-4.75rem)] items-center gap-2 font-sans text-[0.6875rem] leading-4 font-semibold tracking-[0.08em] text-neutral/80 uppercase">
          <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          <span className="truncate" aria-live="polite">
            {status}
          </span>
        </p>
      </MithraStage>

      <p className="mt-2.5 text-center font-sans text-[0.75rem] leading-4 font-medium text-neutral/60">
        {reaction === "held" ? "She likes that" : "Tap to say hi · hold to pat"}
      </p>

      <div className="relative mt-3 min-h-[7.5rem]">
        <div className="flex justify-end">
          <p className="max-w-[88%] rounded-xl rounded-br-sm bg-neutral/10 px-4 py-2.5 text-body-sm text-neutral">
            {selected ? selected.message : "Hi, I'm Mithra. Pick a thought below."}
          </p>
        </div>

        {reply && (
          <div key={reply} className="rise-in mt-2.5 flex justify-start">
            <p className="max-w-[92%] rounded-xl rounded-bl-sm border border-neutral/15 bg-neutral/5 px-4 py-2.5 text-body-sm text-neutral/90">
              {reply.slice(0, revealed)}
              {streaming && (
                <span
                  className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse rounded-[1px] bg-primary align-middle"
                  aria-hidden="true"
                />
              )}
            </p>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sample thoughts to try">
        {DEMO_PROMPTS.map((prompt) => {
          const active = selected?.message === prompt.message;
          return (
            <button
              key={prompt.message}
              type="button"
              aria-pressed={active}
              onClick={() => choosePrompt(prompt)}
              className={cn(
                "min-h-11 rounded-full border px-4 py-2 font-sans text-label-md font-semibold whitespace-nowrap transition-[background-color,border-color,color] duration-200",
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
  );
}
