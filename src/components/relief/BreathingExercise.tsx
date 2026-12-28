"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReliefCompanionPanel } from "@/components/relief/ReliefCompanionPanel";
import { cn } from "@/lib/utils";

const DURATIONS = [
  { seconds: 60, label: "1 min" },
  { seconds: 120, label: "2 min" },
  { seconds: 180, label: "3 min" },
] as const;

type BreathPhase = "inhale" | "hold" | "exhale";

const PHASE_LABELS: Record<BreathPhase, string> = {
  inhale: "Breathe in",
  hold: "Hold gently",
  exhale: "Breathe out",
};

const PHASE_CUES: Record<BreathPhase, string> = {
  inhale: "Through your nose, slowly — about four seconds.",
  hold: "No strain. Just stay soft for four seconds.",
  exhale: "Longer and easy — about six seconds, like fogging a window.",
};

/** 4-4-6 breathing with Mithra. The cycle repeats for 1–3 minutes; stop whenever you like. */
export function BreathingExercise() {
  const [duration, setDuration] = useState<number>(120);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");
  const elapsedRef = useRef(0);

  const finished = elapsed >= duration;
  const cycleElapsed = elapsed % 14;
  const phase: BreathPhase = cycleElapsed < 4 ? "inhale" : cycleElapsed < 8 ? "hold" : "exhale";
  const phaseRemaining =
    phase === "inhale" ? 4 - cycleElapsed : phase === "hold" ? 8 - cycleElapsed : 14 - cycleElapsed;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const next = Math.min(elapsedRef.current + 1, duration);
      elapsedRef.current = next;
      setElapsed(next);
      if (next >= duration) {
        setRunning(false);
        setMessage("Session complete. You showed up for yourself — that's enough.");
      }
    }, 1000);
    return () => clearInterval(id);
  }, [running, duration]);

  function toggleRunning() {
    if (finished) {
      elapsedRef.current = 0;
      setElapsed(0);
      setMessage("Starting again.");
      setRunning(true);
      return;
    }
    if (running) {
      setRunning(false);
      setMessage("Paused. Take your time.");
    } else {
      setRunning(true);
      setMessage(elapsed === 0 ? "Breathing started." : "Resuming.");
    }
  }

  function reset() {
    setRunning(false);
    elapsedRef.current = 0;
    setElapsed(0);
    setMessage("Reset. Start whenever you're ready.");
  }

  function chooseDuration(seconds: number) {
    setRunning(false);
    elapsedRef.current = 0;
    setElapsed(0);
    setDuration(seconds);
    setMessage(`Set to ${seconds === 60 ? "one minute" : seconds === 120 ? "two minutes" : "three minutes"}.`);
  }

  const headLabel = finished
    ? "Done for now"
    : !running && elapsed === 0
      ? "Ready when you are"
      : !running
        ? "Paused"
        : PHASE_LABELS[phase];

  const breathActive = running && !finished;
  const breathScale = breathActive ? (phase === "exhale" ? 0.94 : 1.12) : 1;
  const breathDurationMs = breathActive ? (phase === "inhale" ? 4000 : phase === "exhale" ? 6000 : 400) : 600;

  const minutes = Math.floor((duration - elapsed) / 60);
  const seconds = (duration - elapsed) % 60;
  const timeLabel = `${minutes}:${seconds.toString().padStart(2, "0")}`;
  const progress = Math.min(100, (elapsed / duration) * 100);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div>
        <p className="eyebrow">4-4-6 breathing</p>
        <h2 className="mt-2 font-sans text-headline-md text-on-surface">
          Breathe with Mithra for a minute or two.
        </h2>
        <p className="mt-3 max-w-xl text-body-md text-muted">
          In for four, hold for four, out for six. If the hold feels like too much, skip it and
          simply breathe out a little longer.
        </p>

        {/* Duration */}
        <div className="mt-6">
          <p id="breathing-duration-label" className="eyebrow">
            Session length
          </p>
          <div
            role="group"
            aria-labelledby="breathing-duration-label"
            className="mt-2 flex flex-wrap gap-2"
          >
            {DURATIONS.map((option) => (
              <button
                key={option.seconds}
                type="button"
                aria-pressed={duration === option.seconds}
                disabled={running}
                onClick={() => chooseDuration(option.seconds)}
                className={cn(
                  "min-h-11 rounded-full border px-4 py-2 font-sans text-label-sm tracking-[0.04em] uppercase transition-[background-color,border-color,color] duration-200 disabled:cursor-not-allowed disabled:opacity-50",
                  duration === option.seconds
                    ? "border-secondary bg-secondary text-neutral"
                    : "border-secondary/20 bg-neutral text-on-surface hover:border-secondary/45 hover:bg-surface",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Phase display */}
        <div className="mt-6 rounded-lg border border-secondary/15 bg-surface p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                className="font-sans text-headline-lg text-on-surface"
                aria-live="polite"
                aria-atomic="true"
              >
                {headLabel}
              </p>
              <p className="mt-2 min-h-10 max-w-md text-body-sm text-muted" aria-hidden={finished}>
                {finished
                  ? "Nothing more to do. Notice how your body feels before you move on."
                  : running
                    ? `${PHASE_CUES[phase]} About ${phaseRemaining} second${phaseRemaining === 1 ? "" : "s"}.`
                    : "Press begin, then follow the words. There is no streak to keep."}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-sans text-[0.6875rem] tracking-[0.06em] text-muted uppercase" aria-hidden="true">
                {running ? "This phase" : "Time left"}
              </p>
              <p className="mt-1 font-sans text-[2.25rem] leading-none font-medium text-on-surface tabular-nums" aria-hidden="true">
                {finished ? "0:00" : running ? `${phaseRemaining}s` : timeLabel}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <div
              role="progressbar"
              aria-label="Breathing session progress"
              aria-valuemin={0}
              aria-valuemax={duration}
              aria-valuenow={elapsed}
              aria-valuetext={`${elapsed} of ${duration} seconds`}
              className="h-1.5 w-full overflow-hidden rounded-full bg-secondary/10"
            >
              <div
                className="h-full rounded-full bg-secondary transition-[width] duration-500 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between font-sans text-[0.6875rem] tracking-[0.05em] text-muted uppercase">
              <span>{running ? PHASE_LABELS[phase] : finished ? "Complete" : "4-4-6 rhythm"}</span>
              <span>{running ? `${timeLabel} left` : `${duration / 60} min session`}</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button
              onClick={toggleRunning}
              leftIcon={
                running ? (
                  <Pause className="size-4" aria-hidden="true" />
                ) : (
                  <Play className="size-4" aria-hidden="true" />
                )
              }
              className="min-h-[56px] px-6 py-4 text-label-sm"
            >
              {finished ? "Start again" : running ? "Pause" : elapsed > 0 ? "Resume" : "Begin breathing"}
            </Button>
            {(elapsed > 0 || running) && (
              <Button
                variant="tertiary"
                onClick={reset}
                className="min-h-11 px-1 py-2"
                leftIcon={<RotateCcw className="size-4" aria-hidden="true" />}
              >
                Reset
              </Button>
            )}
          </div>
        </div>

        <p className="mt-4 text-body-sm text-muted">
          Feeling dizzy or uncomfortable? Stop and breathe normally. This is a demo exercise, not
          medical care.
        </p>
      </div>

      <ReliefCompanionPanel
        state="breathing"
        breathScale={breathScale}
        breathDurationMs={breathDurationMs}
      >
        <p className="font-sans text-label-sm tracking-[0.06em] text-neutral/70 uppercase">
          {running ? "Breathing with you" : finished ? "Session complete" : "Mithra is here"}
        </p>
        <p className="mt-2 font-sans text-[2rem] leading-none font-medium text-neutral tabular-nums">
          {timeLabel}
        </p>
        <p className="mt-2 text-body-sm text-neutral/70">
          Nothing to achieve. Just breathe in, stay a moment, and let go a little slower.
        </p>
        <p className="sr-only" role="status" aria-live="polite">
          {message}
        </p>
      </ReliefCompanionPanel>
    </div>
  );
}
