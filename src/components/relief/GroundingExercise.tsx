"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CircleCheck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { ReliefCompanionPanel } from "@/components/relief/ReliefCompanionPanel";
import { cn } from "@/lib/utils";

interface GroundingStep {
  count: number;
  sense: string;
  title: string;
  prompt: string;
  hint: string;
  placeholder: string;
}

const STEPS: GroundingStep[] = [
  {
    count: 5,
    sense: "See",
    title: "Five things you can see",
    prompt:
      "Let your eyes land on five things around you. You don't have to name them out loud — noticing counts.",
    hint: "The edge of your desk, a cable, the colour of the wall, a speck on the floor.",
    placeholder: "e.g. blue mug, ceiling fan…",
  },
  {
    count: 4,
    sense: "Touch",
    title: "Four things you can feel",
    prompt:
      "Notice four things you can touch right now: your feet on the floor, the fabric of your sleeve, the chair under you.",
    hint: "Press your feet down gently. Feel the temperature of the air on your hands.",
    placeholder: "e.g. cool desk, soft sleeve…",
  },
  {
    count: 3,
    sense: "Hear",
    title: "Three things you can hear",
    prompt:
      "Listen past the loudest sound. What are three things you can hear, close by or far away?",
    hint: "A fan, a door, footsteps, your own breathing, birds outside.",
    placeholder: "e.g. fan hum, distant traffic…",
  },
  {
    count: 2,
    sense: "Smell",
    title: "Two things you can smell",
    prompt:
      "Take a slow breath through your nose. What are two smells you can find — or two smells you like?",
    hint: "Soap, coffee, rain on concrete, a favourite food. Imagining one counts too.",
    placeholder: "e.g. soap, chai…",
  },
  {
    count: 1,
    sense: "Taste",
    title: "One thing you can taste",
    prompt:
      "Notice one taste in your mouth, or one thing you'd like to taste. A sip of water counts.",
    hint: "Take a sip of water if there's some nearby. That's the whole step.",
    placeholder: "e.g. mint, water…",
  },
];

/** 5-4-3-2-1 grounding walkthrough. Notes are optional and stay in memory only. */
export function GroundingExercise() {
  const [stepIndex, setStepIndex] = useState(0);
  const [notes, setNotes] = useState<string[]>(["", "", "", "", ""]);
  const [finished, setFinished] = useState(false);
  const step = STEPS[stepIndex]!;

  function updateNote(value: string) {
    setNotes((previous) => previous.map((note, index) => (index === stepIndex ? value : note)));
  }

  function goNext() {
    if (stepIndex === STEPS.length - 1) {
      setFinished(true);
      return;
    }
    setStepIndex((index) => index + 1);
  }

  function goBack() {
    if (finished) {
      setFinished(false);
      setStepIndex(STEPS.length - 1);
      return;
    }
    setStepIndex((index) => Math.max(0, index - 1));
  }

  function startAgain() {
    setStepIndex(0);
    setNotes(["", "", "", "", ""]);
    setFinished(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div>
        <p className="eyebrow">5-4-3-2-1 grounding</p>
        <h2 className="mt-2 font-sans text-headline-md text-on-surface">
          Come back to the room, one sense at a time.
        </h2>
        <p className="mt-3 max-w-xl text-body-md text-muted">
          When your mind is racing ahead, your senses are still here. Move through five small
          steps at your own pace — no typing required.
        </p>

        {finished ? (
          <div className="mt-6 rounded-lg border border-secondary/15 bg-surface p-5 md:p-6">
            <span className="grid size-12 place-items-center rounded-full bg-primary text-on-surface" aria-hidden="true">
              <CircleCheck className="size-6" />
            </span>
            <h3 className="mt-4 font-sans text-headline-md text-on-surface" role="status">
              You came back to right here.
            </h3>
            <p className="mt-3 max-w-lg text-body-md text-muted">
              That was a minute of noticing. If your mind drifts off again later, you can walk
              through the senses once more — or just do one of them.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button
                onClick={startAgain}
                leftIcon={<RotateCcw className="size-4" aria-hidden="true" />}
                className="min-h-[56px] px-6 py-4 text-label-sm"
              >
                Go through it again
              </Button>
              <Button variant="tertiary" onClick={goBack} className="min-h-11 px-1 py-2">
                Back to the last step
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-lg border border-secondary/15 bg-surface p-5 md:p-6">
            {/* Step rail */}
            <ol className="flex items-center gap-2" aria-label="Grounding steps">
              {STEPS.map((item, index) => {
                const state = index < stepIndex ? "done" : index === stepIndex ? "current" : "upcoming";
                return (
                  <li key={item.count} className="flex flex-1 items-center gap-2">
                    <span
                      aria-current={state === "current" ? "step" : undefined}
                      className={cn(
                        "grid h-8 min-w-8 place-items-center rounded-full border font-mono text-label-sm tabular-nums",
                        state === "current" && "border-secondary bg-secondary text-neutral",
                        state === "done" && "border-secondary/20 bg-neutral text-on-surface",
                        state === "upcoming" && "border-secondary/15 bg-transparent text-muted",
                      )}
                    >
                      {item.count}
                      <span className="sr-only">
                        {state === "current" ? " — current step" : state === "done" ? " — done" : " — upcoming"}
                      </span>
                    </span>
                    {index < STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={cn("h-px flex-1", index < stepIndex ? "bg-secondary/40" : "bg-secondary/15")}
                      />
                    )}
                  </li>
                );
              })}
            </ol>

            <p className="eyebrow mt-6">Step {stepIndex + 1} of {STEPS.length} · {step.sense}</p>
            <div className="mt-3 flex items-start gap-4">
              <p
                className="font-sans text-[4.5rem] leading-[0.85] font-medium text-on-surface"
                aria-hidden="true"
              >
                {step.count}
              </p>
              <div className="min-w-0 pt-1">
                <h3
                  className="font-sans text-headline-sm text-on-surface"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {step.title}
                </h3>
                <p className="mt-2 text-body-md text-muted">{step.prompt}</p>
              </div>
            </div>

            <p className="mt-4 rounded-md border border-secondary/10 bg-neutral px-4 py-3 text-body-sm text-muted">
              <span className="font-semibold text-on-surface">A little help: </span>
              {step.hint}
            </p>

            <div className="mt-5 space-y-2">
              <label
                htmlFor="grounding-note"
                className="block font-mono text-label-sm tracking-[0.05em] text-on-surface uppercase"
              >
                {step.count === 1 ? "Jot it down" : "Jot a few down"}
                <span className="ml-2 tracking-[0.02em] text-muted normal-case">(optional)</span>
              </label>
              <Input
                id="grounding-note"
                value={notes[stepIndex] ?? ""}
                onChange={(event) => updateNote(event.target.value)}
                placeholder={step.placeholder}
                maxLength={140}
                autoComplete="off"
                aria-describedby="grounding-note-hint"
              />
              <p id="grounding-note-hint" className="text-body-sm text-muted">
                Only if it helps. Notes stay in memory and clear when you reload.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="tertiary"
                onClick={goBack}
                disabled={stepIndex === 0}
                className="min-h-11 px-1 py-2 disabled:opacity-40"
                leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
              >
                Back
              </Button>
              <Button
                onClick={goNext}
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                className="min-h-[56px] px-6 py-4 text-label-sm"
              >
                {stepIndex === STEPS.length - 1 ? "Finish" : "Next sense"}
              </Button>
            </div>
          </div>
        )}
      </div>

      <ReliefCompanionPanel state={finished ? "happy" : "calm"}>
        <p className="font-mono text-label-sm tracking-[0.06em] text-neutral/70 uppercase">
          {finished ? "Right here with you" : `${step.count} to notice`}
        </p>
        <p className="mt-2 font-sans text-headline-sm text-neutral">
          {finished ? "Nothing to rush back to." : "No rush. One sense at a time."}
        </p>
        <p className="mt-2 text-body-sm text-neutral/70">
          If a step doesn&apos;t work for you — no smell, no taste — just move on. Noticing that is
          part of it too.
        </p>
      </ReliefCompanionPanel>
    </div>
  );
}
