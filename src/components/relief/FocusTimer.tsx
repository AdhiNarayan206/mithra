"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";
import { ReliefCompanionPanel } from "@/components/relief/ReliefCompanionPanel";
import { cn } from "@/lib/utils";

export type FocusMinutes = 5 | 10 | 15;

const FOCUS_OPTIONS: FocusMinutes[] = [5, 10, 15];

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

/** A short, pressure-free focus block. Leaving early is always allowed. */
export function FocusTimer({ initialMinutes }: { initialMinutes: FocusMinutes }) {
  const [duration, setDuration] = useState<FocusMinutes>(initialMinutes);
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);
  const [running, setRunning] = useState(false);
  const [task, setTask] = useState("");
  const [message, setMessage] = useState("");
  const secondsRef = useRef(initialMinutes * 60);

  const totalSeconds = duration * 60;
  const completed = secondsLeft === 0;
  const elapsed = totalSeconds - secondsLeft;
  const hasStarted = elapsed > 0;
  const progress = Math.min(100, (elapsed / totalSeconds) * 100);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const next = Math.max(secondsRef.current - 1, 0);
      secondsRef.current = next;
      setSecondsLeft(next);
      if (next === 0) {
        setRunning(false);
        setMessage("Focus block complete. Whatever you did counts — even if it was just sitting down.");
      }
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  function toggleRunning() {
    if (completed) {
      const fresh = totalSeconds;
      secondsRef.current = fresh;
      setSecondsLeft(fresh);
      setRunning(true);
      setMessage("Focus block started.");
      return;
    }
    if (running) {
      setRunning(false);
      setMessage("Paused. The timer will wait.");
    } else {
      setRunning(true);
      setMessage(hasStarted ? "Resuming the focus block." : "Focus block started.");
    }
  }

  function resetTimer() {
    setRunning(false);
    secondsRef.current = totalSeconds;
    setSecondsLeft(totalSeconds);
    setMessage("Timer reset.");
  }

  function chooseDuration(minutes: FocusMinutes) {
    setRunning(false);
    setDuration(minutes);
    const fresh = minutes * 60;
    secondsRef.current = fresh;
    setSecondsLeft(fresh);
    setMessage(`Set to ${minutes} minutes.`);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <div>
        <p className="eyebrow">Short focus timer</p>
        <h2 className="mt-2 font-sans text-headline-md text-on-surface">
          One small thing, for a few quiet minutes.
        </h2>
        <p className="mt-3 max-w-xl text-body-md text-muted">
          Pick a short block, name one thing, and let the rest wait until it rings. Stopping early
          isn&apos;t failing — it&apos;s just information about today.
        </p>

        {/* Duration */}
        <div className="mt-6">
          <p id="focus-duration-label" className="eyebrow">
            Block length
          </p>
          <div role="group" aria-labelledby="focus-duration-label" className="mt-2 flex flex-wrap gap-2">
            {FOCUS_OPTIONS.map((minutes) => (
              <button
                key={minutes}
                type="button"
                aria-pressed={duration === minutes}
                disabled={running}
                onClick={() => chooseDuration(minutes)}
                className={cn(
                  "min-h-11 rounded-full border px-4 py-2 font-mono text-label-sm tracking-[0.04em] uppercase transition-[background-color,border-color,color] duration-200 disabled:cursor-not-allowed disabled:opacity-50",
                  duration === minutes
                    ? "border-secondary bg-secondary text-neutral"
                    : "border-secondary/20 bg-neutral text-on-surface hover:border-secondary/45 hover:bg-surface",
                )}
              >
                {minutes} min
              </button>
            ))}
          </div>
        </div>

        {/* Timer */}
        <div className="mt-6 rounded-lg border border-secondary/15 bg-surface p-5 md:p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">{running ? "In progress" : completed ? "Complete" : hasStarted ? "Paused" : "Ready"}</p>
              <p
                role="timer"
                aria-label={`${formatClock(secondsLeft)} remaining`}
                className="mt-2 font-sans text-[clamp(3.5rem,12vw,5rem)] leading-[0.95] font-medium text-on-surface tabular-nums"
              >
                {formatClock(secondsLeft)}
              </p>
            </div>
            {task.trim().length > 0 && (
              <p className="max-w-xs rounded-md border border-secondary/10 bg-neutral px-3.5 py-2.5 text-body-sm text-muted sm:text-right">
                <span className="block font-mono text-[0.6875rem] tracking-[0.05em] uppercase">
                  One thing
                </span>
                <span className="mt-0.5 block font-medium text-on-surface">{task.trim()}</span>
              </p>
            )}
          </div>

          <div
            role="progressbar"
            aria-label="Focus block progress"
            aria-valuemin={0}
            aria-valuemax={totalSeconds}
            aria-valuenow={elapsed}
            aria-valuetext={`${formatClock(elapsed)} of ${formatClock(totalSeconds)}`}
            className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-secondary/10"
          >
            <div
              className="h-full rounded-full bg-secondary transition-[width] duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            />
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
              {completed ? "Start another block" : running ? "Pause" : hasStarted ? "Resume" : "Start focus block"}
            </Button>
            {(hasStarted || running) && (
              <Button
                variant="tertiary"
                onClick={resetTimer}
                className="min-h-11 px-1 py-2"
                leftIcon={<RotateCcw className="size-4" aria-hidden="true" />}
              >
                Reset
              </Button>
            )}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {message}
          </p>

          {completed && (
            <p className="mt-4 rounded-md border border-secondary/15 bg-neutral px-4 py-3 text-body-md text-on-surface" role="status">
              That&apos;s it. Whatever you did counts — even if it was just sitting down.
            </p>
          )}
        </div>

        <div className="mt-5 space-y-2">
          <label
            htmlFor="focus-task"
            className="block font-mono text-label-sm tracking-[0.05em] text-on-surface uppercase"
          >
            One thing for this block <span className="ml-2 tracking-[0.02em] text-muted normal-case">(optional)</span>
          </label>
          <Input
            id="focus-task"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="e.g. Read the first six slides"
            maxLength={100}
            autoComplete="off"
            aria-describedby="focus-task-hint"
          />
          <p id="focus-task-hint" className="text-body-sm text-muted">
            Keep it small enough to start while still feeling nervous. Clears when you reload.
          </p>
        </div>
      </div>

      <ReliefCompanionPanel state={running ? "calm" : completed ? "happy" : "idle"}>
        <p className="font-mono text-label-sm tracking-[0.06em] text-neutral/70 uppercase">
          {running ? "Mithra is sitting with you" : completed ? "Nicely done" : "No pressure"}
        </p>
        <p className="mt-2 font-sans text-headline-sm text-neutral">
          {running
            ? "The rest can wait until it rings."
            : completed
              ? "Close the laptop for a moment."
              : "You only have to stay until it rings."}
        </p>
        <p className="mt-2 text-body-sm text-neutral/70">
          No scores, no streak. One short block is a complete practice on its own.
        </p>
      </ReliefCompanionPanel>
    </div>
  );
}
