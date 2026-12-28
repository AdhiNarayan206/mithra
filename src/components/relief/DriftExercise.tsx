"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useReducedMotion } from "motion/react";
import { Send, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReliefCompanionPanel } from "@/components/relief/ReliefCompanionPanel";

type DriftPhase = "writing" | "drifting" | "done";

const FIELD_ON_DARK =
  "min-h-12 w-full rounded-sm border border-neutral/25 bg-neutral/10 px-3 py-3 font-sans text-body-md text-neutral placeholder:text-neutral/45 transition-colors duration-200 hover:border-neutral/45 focus:border-primary";

/** "Let it drift" — a one-minute calming mini activity. Worries stay in memory only. */
export function DriftExercise() {
  const [worry, setWorry] = useState("");
  const [phase, setPhase] = useState<DriftPhase>("writing");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function setItDown(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase("drifting");
    timerRef.current = setTimeout(
      () => setPhase("done"),
      reduceMotion ? 1400 : 5600,
    );
  }

  function startAgain() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setWorry("");
    setPhase("writing");
  }

  const boatLabel = worry.trim() || "a worry";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div>
        <p className="eyebrow">Let it drift · One-minute pause</p>
        <h2 className="mt-2 font-sans text-headline-md text-on-surface">
          Set a worry down on a paper boat.
        </h2>
        <p className="mt-3 max-w-xl text-body-md text-muted">
          You don&apos;t have to make the worry disappear. For the next minute, imagine setting it
          on a boat and watching it float a little way off.
        </p>

        <div className="dark-surface relative mt-6 overflow-hidden rounded-lg bg-secondary text-neutral">
          {/* water lines */}
          <svg
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full text-neutral/20"
            viewBox="0 0 800 110"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 44 C 120 24, 200 64, 320 44 S 520 24, 640 44 S 760 62, 800 46" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 66 C 140 46, 220 86, 360 66 S 560 46, 680 66 S 770 82, 800 68" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 88 C 100 72, 240 104, 400 88 S 600 70, 720 88 S 780 98, 800 90" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10 flex min-h-[19rem] flex-col p-5 md:min-h-[20rem] md:p-7">
            {phase === "writing" && (
              <form onSubmit={setItDown} className="flex flex-1 flex-col">
                <label
                  htmlFor="drift-worry"
                  className="font-sans text-label-sm tracking-[0.05em] text-neutral/80 uppercase"
                >
                  A worry you&apos;d like to set down
                  <span className="ml-2 tracking-[0.02em] text-neutral/55 normal-case">(optional)</span>
                </label>
                <input
                  id="drift-worry"
                  type="text"
                  value={worry}
                  onChange={(event) => setWorry(event.target.value)}
                  maxLength={80}
                  autoComplete="off"
                  placeholder="e.g. I haven't started the assignment"
                  className={`${FIELD_ON_DARK} mt-2`}
                  aria-describedby="drift-hint"
                />
                <p id="drift-hint" className="mt-2 text-body-sm text-neutral/65">
                  One line or one word is plenty. It stays in memory and clears when you reload —
                  it is never sent or saved.
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                  <Button
                    type="submit"
                    leftIcon={<Send className="size-4" aria-hidden="true" />}
                    className="min-h-[56px] px-6 py-4 text-label-sm"
                  >
                    Set it down
                  </Button>
                  <span className="font-sans text-label-sm tracking-[0.03em] text-neutral/55">
                    {worry.length}/80
                  </span>
                </div>
              </form>
            )}

            {phase === "drifting" && (
              <div className="relative flex flex-1 flex-col">
                <p className="font-sans text-label-sm tracking-[0.05em] text-neutral/70 uppercase">
                  Watch it float a little way off
                </p>
                <p className="mt-2 max-w-sm font-sans text-headline-sm text-neutral">
                  You don&apos;t have to follow it.
                </p>

                <div className="drift-boat absolute top-[9.5rem] left-4 z-10 flex max-w-[80%] items-center gap-2 rounded-full border border-secondary/20 bg-neutral px-3 py-2 text-on-surface md:top-[10.5rem]">
                  <svg viewBox="0 0 48 36" className="size-6 shrink-0" aria-hidden="true">
                    <path d="M24 3 40 20H8Z" fill="#f4ece4" stroke="#232323" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M24 4v15" stroke="#232323" strokeWidth="2" />
                    <path d="M4 22h40l-6 10H10Z" fill="#ff9100" stroke="#232323" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                  <span className="truncate font-sans text-label-sm">{boatLabel}</span>
                </div>

                <p className="sr-only" role="status" aria-live="polite">
                  Your boat is drifting away. Take a slow breath while it goes.
                </p>
              </div>
            )}

            {phase === "done" && (
              <div className="flex flex-1 flex-col justify-center">
                <span className="grid size-12 place-items-center rounded-full bg-primary text-on-surface" aria-hidden="true">
                  <Waves className="size-6" />
                </span>
                <h3 className="mt-4 font-sans text-headline-md text-neutral" role="status">
                  It&apos;s okay if it comes back.
                </h3>
                <p className="mt-3 max-w-lg text-body-md text-neutral/80">
                  The point wasn&apos;t to get rid of the worry forever — just to give it a minute
                  of distance. If it returns later, you can set it down again.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button
                    variant="on-dark"
                    onClick={startAgain}
                    className="min-h-[56px] px-6 py-4 text-label-sm"
                  >
                    Set down another
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 text-body-sm text-muted">
          A grounding-style imagination pause for this demo, not a treatment. If a worry keeps
          taking over your days, talking to a person can help — Support Connect has sample options.
        </p>
      </div>

      <ReliefCompanionPanel state={phase === "writing" ? "idle" : phase === "drifting" ? "calm" : "happy"}>
        <p className="font-sans text-label-sm tracking-[0.06em] text-neutral/70 uppercase">
          {phase === "writing" ? "Mithra is here" : phase === "drifting" ? "Watching it go" : "You gave it a minute"}
        </p>
        <p className="mt-2 font-sans text-headline-sm text-neutral">
          {phase === "writing"
            ? "You can type a worry, or just picture one."
            : phase === "drifting"
              ? "No need to solve it right now."
              : "Nothing to fix. You showed up."}
        </p>
        <p className="mt-2 text-body-sm text-neutral/70">
          Thoughts are allowed to come and go. You don&apos;t have to chase this one.
        </p>
      </ReliefCompanionPanel>
    </div>
  );
}
