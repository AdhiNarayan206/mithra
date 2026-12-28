"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { CompanionState } from "@/services/types";
import { cn } from "@/lib/utils";
import { drawMithra, MITHRA_SPRITE_SIZE, type MithraTone } from "./mithra-sprite";

export type CompanionSize = "xs" | "sm" | "md" | "lg" | "xl";

interface MithraCompanionProps {
  state?: CompanionState;
  size?: CompanionSize;
  /**
   * "dark" = ink sprite for light surfaces (default).
   * "light" = paper sprite for dark panels.
   */
  tone?: MithraTone;
  label?: string;
  decorative?: boolean;
  /**
   * Renders Mithra as a button. Tapping, clicking or pressing Enter/Space makes
   * them hop and smile. Keep off for companions beside forms or chat input.
   */
  interactive?: boolean;
  /** Used by the breathing exercise. 1 = resting size. */
  breathScale?: number;
  /** How long Mithra takes to ease toward the next breath size. */
  breathDurationMs?: number;
  className?: string;
}

const DEFAULT_LABELS: Record<CompanionState, string> = {
  idle: "Mithra, a small pixel lamp-sprite with a glowing flame tuft, looking around.",
  listening: "Mithra is listening, eyes wide and flame tuft perked up.",
  thinking: "Mithra is thinking, looking up at three floating dots.",
  breathing:
    "Mithra is breathing along with you, growing larger on the inhale and settling on the exhale.",
  happy: "Mithra looks bright and happy, hopping with little sparkles around them.",
  calm: "Mithra is calm and still with you, eyes soft.",
};

const INTERACTIVE_LABEL = "Say hello to Mithra";
const HOP_DURATION_MS = 560;
const BLINK_DURATION_MS = 130;
const DRAW_INTERVAL_MS = 70;
const REDUCED_CHEER_MS = 650;

/**
 * Mithra's original animated pixel companion (see mithra-sprite.ts).
 *
 * The canvas is a fixed 40 × 40 pixel grid scaled with `image-rendering:
 * pixelated`, so the drawing stays crisp at every size without DPR maths.
 * Motion is paused for `prefers-reduced-motion`: a still frame is drawn for
 * the current pose, and greeting presses show a still happy frame instead of
 * a hop.
 */
export function MithraCompanion({
  state = "idle",
  size = "md",
  tone = "dark",
  label,
  decorative = false,
  interactive = false,
  breathScale = 1,
  breathDurationMs = 4000,
  className,
}: MithraCompanionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hopStartRef = useRef<number | null>(null);
  const breathRef = useRef(breathScale);
  const cheerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [cheer, setCheer] = useState(false);
  const reduceMotion = useReducedMotion();
  const prefersReduced = reduceMotion === true;

  useEffect(
    () => () => {
      if (cheerTimerRef.current) clearTimeout(cheerTimerRef.current);
    },
    [],
  );

  const handleGreet = useCallback(() => {
    if (state === "breathing" || state === "thinking") return;
    if (prefersReduced) {
      setCheer(true);
      if (cheerTimerRef.current) clearTimeout(cheerTimerRef.current);
      cheerTimerRef.current = setTimeout(() => setCheer(false), REDUCED_CHEER_MS);
      return;
    }
    hopStartRef.current = performance.now();
  }, [prefersReduced, state]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (prefersReduced) {
      drawMithra(ctx, {
        state,
        tone,
        time: 0,
        breathScale: state === "breathing" ? breathScale : 1,
        cheer,
      });
      return;
    }

    let raf = 0;
    let disposed = false;
    let lookX = 0;
    let lookY = 0;
    let targetX = 0;
    let targetY = 0;
    let nextBlink = 2200 + Math.random() * 2400;
    let blinkStart = 0;
    let lastDraw = -Infinity;
    let prevNow = performance.now();
    let breath = state === "breathing" ? breathRef.current : 1;
    breathRef.current = breath;

    // Tiny companions (chat header, message avatars) blink and bob, but do not
    // chase the pointer — it would be noise at that size and they are decorative.
    const trackPointer = size !== "xs" && size !== "sm" && state !== "breathing" && state !== "thinking";

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      targetX = Math.min(1, Math.max(-1, (event.clientX - centerX) / Math.max(150, innerWidth * 0.22)));
      targetY = Math.min(1, Math.max(-1, (event.clientY - centerY) / Math.max(150, innerHeight * 0.22)));
    };

    if (trackPointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const paintFrame = (now: number, blinking: boolean) => {
      let hopLift = 0;
      let hopCheer = false;
      const hopStart = hopStartRef.current;
      if (hopStart !== null) {
        const progress = (now - hopStart) / HOP_DURATION_MS;
        if (progress >= 1) {
          hopStartRef.current = null;
        } else if (progress >= 0) {
          hopLift = Math.round(Math.sin(Math.PI * progress) * 3);
          hopCheer = true;
        }
      }

      drawMithra(ctx, {
        state,
        tone,
        time: now,
        lookX,
        lookY,
        blink: blinking,
        hopLift,
        cheer: hopCheer,
        breathScale: state === "breathing" ? breath : 1,
      });
    };

    const start = performance.now();
    prevNow = start;
    paintFrame(start, false);
    lastDraw = start;

    const frame = (now: number) => {
      if (disposed) return;

      const dt = Math.min(64, Math.max(0, now - prevNow));
      prevNow = now;

      if (trackPointer) {
        const ease = 1 - Math.exp(-dt / 90);
        lookX += (targetX - lookX) * ease;
        lookY += (targetY - lookY) * ease;
      }

      if (state === "breathing") {
        const tau = Math.max(300, breathDurationMs) * 0.3;
        breath += (breathScale - breath) * (1 - Math.exp(-dt / tau));
        breathRef.current = breath;
      }

      if (blinkStart === 0 && now >= nextBlink) blinkStart = now;
      const blinking = blinkStart !== 0 && now - blinkStart < BLINK_DURATION_MS;
      if (blinkStart !== 0 && !blinking) {
        blinkStart = 0;
        nextBlink = now + 2200 + Math.random() * 2800;
      }

      if (now - lastDraw >= DRAW_INTERVAL_MS) {
        lastDraw = now;
        paintFrame(now, blinking);
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [state, tone, size, breathScale, breathDurationMs, prefersReduced, cheer]);

  const canvas = (
    <canvas
      ref={canvasRef}
      width={MITHRA_SPRITE_SIZE}
      height={MITHRA_SPRITE_SIZE}
      aria-hidden="true"
      className="mithra__canvas"
    />
  );

  if (interactive) {
    return (
      <button
        type="button"
        onClick={handleGreet}
        aria-label={label ?? INTERACTIVE_LABEL}
        className={cn("mithra mithra--interactive", className)}
        data-state={state}
        data-size={size}
        data-tone={tone}
      >
        {canvas}
      </button>
    );
  }

  if (decorative) {
    return (
      <span
        aria-hidden="true"
        className={cn("mithra", className)}
        data-state={state}
        data-size={size}
        data-tone={tone}
      >
        {canvas}
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={label ?? DEFAULT_LABELS[state]}
      className={cn("mithra", className)}
      data-state={state}
      data-size={size}
      data-tone={tone}
    >
      {canvas}
    </span>
  );
}
