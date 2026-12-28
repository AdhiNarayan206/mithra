"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { CharacterSvg, type MithraArtVariant } from "./MithraCharacterArt";

/**
 * Mithra as an original anime-style companion, drawn in layered SVG.
 *
 * The "living" character for Landing and Chat. Every part (hair, flame tuft,
 * eyes, brows, mouth, blush, sparkles, hearts) is its own SVG group, and one
 * requestAnimationFrame loop moves them directly without React re-renders.
 * `prefers-reduced-motion` draws a single still frame per state; tiny avatars
 * pass `animated={false}` for the same reason.
 */

export type MithraCharacterState =
  | "idle"
  | "listening"
  | "thinking"
  | "speaking"
  | "calm"
  | "happy"
  | "breathing";

export type MithraReaction = "greet" | "held";

interface MithraCharacterProps {
  state?: MithraCharacterState;
  /** "bust" shows the character with shoulders; "face" crops to the head for avatars. */
  variant?: MithraArtVariant;
  /** Set false for static avatars (no animation loop). */
  animated?: boolean;
  /** Renders Mithra as a button: tap or Enter/Space to say hi, press and hold to pat. */
  interactive?: boolean;
  decorative?: boolean;
  label?: string;
  onReactionChange?: (reaction: MithraReaction | null) => void;
  className?: string;
}

const DEFAULT_LABELS: Record<MithraCharacterState, string> = {
  idle: "Mithra, a friendly anime-style companion with cream hair, amber eyes and a glowing flame tuft, looking around.",
  listening: "Mithra is listening closely, eyes bright and head tilted toward you.",
  thinking: "Mithra is thinking, eyes raised as floating sparkles twinkle.",
  speaking: "Mithra is speaking, her mouth moving along with a soft voice waveform.",
  calm: "Mithra is calm and still with you, eyes soft.",
  happy: "Mithra looks happy, eyes closed in a smile with sparkles and little hearts around her.",
  breathing: "Mithra is breathing slowly with you.",
};

const INTERACTIVE_LABEL = "Say hello to Mithra";
const FRAME_MS = 33;
const BLINK_MS = 130;
const GREET_MS = 700;
const HOLD_DELAY_MS = 280;
const RELEASE_LINGER_MS = 420;

const SPARKLES = [
  { x: 40, y: 66, s: 1 },
  { x: 202, y: 88, s: 0.8 },
  { x: 192, y: 34, s: 0.62 },
  { x: 44, y: 150, s: 0.72 },
];

const clamp1 = (value: number) => Math.max(-1, Math.min(1, value));
const round2 = (value: number) => Math.round(value * 100) / 100;

export function MithraCharacter({
  state = "idle",
  variant = "bust",
  animated = true,
  interactive = false,
  decorative = false,
  label,
  onReactionChange,
  className,
}: MithraCharacterProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [reaction, setReaction] = useState<MithraReaction | null>(null);
  const reactionRef = useRef<MithraReaction | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onReactionRef = useRef(onReactionChange);
  const reduceMotion = useReducedMotion();
  const prefersReduced = reduceMotion === true;

  useEffect(() => {
    onReactionRef.current = onReactionChange;
  }, [onReactionChange]);

  useEffect(
    () => () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      if (endTimerRef.current) clearTimeout(endTimerRef.current);
    },
    [],
  );

  const applyReaction = useCallback((next: MithraReaction | null) => {
    if (reactionRef.current === next) return;
    reactionRef.current = next;
    setReaction(next);
    onReactionRef.current?.(next);
  }, []);

  const scheduleEnd = useCallback(
    (delay: number) => {
      if (endTimerRef.current) clearTimeout(endTimerRef.current);
      endTimerRef.current = setTimeout(() => {
        endTimerRef.current = null;
        applyReaction(null);
      }, delay);
    },
    [applyReaction],
  );

  function beginPointer(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (endTimerRef.current) {
      clearTimeout(endTimerRef.current);
      endTimerRef.current = null;
    }
    applyReaction("greet");
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is a nice-to-have; hold still works without it.
    }
    holdTimerRef.current = setTimeout(() => {
      holdTimerRef.current = null;
      applyReaction("held");
    }, HOLD_DELAY_MS);
  }

  function endPointer() {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    scheduleEnd(RELEASE_LINGER_MS);
  }

  function handleClick(event: ReactMouseEvent<HTMLButtonElement>) {
    // Pointer presses already greeted on pointerdown; only keyboard activation lands here.
    if (event.detail !== 0) return;
    if (endTimerRef.current) {
      clearTimeout(endTimerRef.current);
      endTimerRef.current = null;
    }
    applyReaction("greet");
    scheduleEnd(GREET_MS);
  }

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const part = (name: string) => svg.querySelector<SVGElement>(`[data-part="${name}"]`);

    const parts = {
      head: part("head"),
      body: part("body"),
      backHair: part("back-hair"),
      flame: part("flame"),
      lockL: part("lock-l"),
      lockR: part("lock-r"),
      eyeL: part("eye-l"),
      eyeR: part("eye-r"),
      openL: part("eye-open-l"),
      openR: part("eye-open-r"),
      happyL: part("eye-happy-l"),
      happyR: part("eye-happy-r"),
      gazeL: part("gaze-l"),
      gazeR: part("gaze-r"),
      browL: part("brow-l"),
      browR: part("brow-r"),
      mouthSmile: part("mouth-smile"),
      mouthOpen: part("mouth-open"),
      blushL: part("blush-l"),
      blushR: part("blush-r"),
      sparkles: [0, 1, 2, 3].map((index) => part(`sparkle-${index}`)),
    };

    const paint = (now: number, lookX: number, lookY: number, blink: boolean) => {
      const t = now / 1000;
      const happy = state === "happy" || reaction !== null;
      const held = reaction === "held";
      const isCalm = state === "calm" || state === "breathing";
      const isListening = state === "listening";
      const isThinking = state === "thinking";
      const isSpeaking = state === "speaking" && !happy;
      const breath = Math.sin(t * 1.4);

      // Head: tilt, lean and bounce around the neck.
      let tilt = lookX * 2.2;
      let headX = lookX * 1.6;
      let headY = breath * 1.1 + lookY * 1.2;
      if (isListening) {
        tilt = -3.4 + lookX * 1.2;
        headX -= 1;
        headY += 2.4;
      } else if (isThinking) {
        tilt = 2.6 + lookX * 0.8;
        headY -= 1.4;
      } else if (isSpeaking) {
        tilt = Math.sin(t * 4.6) * 1.6;
        headY += Math.abs(Math.sin(t * 4.6)) * 0.8;
      } else if (happy) {
        tilt = held ? Math.sin(t * 3.2) * 1.6 : Math.sin(t * 8.5) * 2;
        headY += held ? -1.2 : -Math.abs(Math.sin(t * 8.5)) * 3.4 - 1;
      } else if (isCalm) {
        tilt = 1.8 + lookX * 0.8;
        headY += 1.5;
      }
      parts.head?.setAttribute(
        "transform",
        `translate(${round2(headX)} ${round2(headY)}) rotate(${round2(tilt)} 120 184)`,
      );

      parts.body?.setAttribute("transform", `translate(0 ${round2(breath * 1.2)})`);
      parts.backHair?.setAttribute(
        "transform",
        `rotate(${round2(Math.sin(t * 0.9) * 0.9 + (happy ? Math.sin(t * 5.2) * 1.1 : 0))} 120 60)`,
      );

      // Long side locks sway; they perk outward when listening and flare when delighted.
      let lockL = Math.sin(t * 1.5) * 2.1 + lookX * 0.8;
      let lockR = Math.sin(t * 1.5 + 0.9) * 2.1 + lookX * 0.8;
      if (isListening) {
        lockL += 2.6;
        lockR -= 2.6;
      } else if (happy) {
        const wag = (held ? 1.4 : 2.4) + Math.abs(Math.sin(t * 6)) * 2.2;
        lockL += wag;
        lockR -= wag;
      } else if (isThinking) {
        lockL -= 1.2;
        lockR -= 2.2;
      }
      parts.lockL?.setAttribute("transform", `rotate(${round2(lockL)} 62 98)`);
      parts.lockR?.setAttribute("transform", `rotate(${round2(lockR)} 178 98)`);

      // Flame tuft flicker.
      let flameRot = Math.sin(t * 2.3) * 4 + Math.sin(t * 5.9) * 1.6;
      if (isThinking) flameRot = -6.5 + Math.sin(t * 3.1) * 2.4;
      else if (isListening) flameRot = Math.sin(t * 5.2) * 2.6;
      else if (happy) flameRot = Math.sin(t * 11) * 6;
      else if (isCalm) flameRot = Math.sin(t * 1.5) * 2.6;
      parts.flame?.setAttribute("transform", `rotate(${round2(flameRot)} 120 46)`);

      // Eyes: open amount, gaze direction, happy arcs.
      const openBase = isCalm ? 0.62 : isListening ? 1.07 : isThinking ? 0.94 : 1;
      const openY = blink && !happy ? 0.06 : openBase;
      let gx = lookX * 3.6;
      let gy = lookY * 2.4;
      if (isThinking) {
        gx = 3.6;
        gy = -2.8;
      } else if (isListening) {
        gx = lookX * 1.2;
        gy = 1;
      } else if (isSpeaking) {
        gx = Math.sin(t * 2.1) * 0.8;
        gy = 0.2;
      } else if (isCalm) {
        gx = lookX * 1;
        gy = 1.6 + lookY * 0.6;
      } else if (happy) {
        gx = 0;
        gy = 0;
      }
      parts.eyeL?.setAttribute("transform", `translate(95 133) scale(1 ${openY.toFixed(3)})`);
      parts.eyeR?.setAttribute("transform", `translate(145 133) scale(1 ${openY.toFixed(3)})`);
      parts.gazeL?.setAttribute("transform", `translate(${round2(gx)} ${round2(gy)})`);
      parts.gazeR?.setAttribute("transform", `translate(${round2(gx)} ${round2(gy)})`);
      const eyeOpacity = happy ? "0" : "1";
      const arcOpacity = happy ? "1" : "0";
      parts.openL?.setAttribute("opacity", eyeOpacity);
      parts.openR?.setAttribute("opacity", eyeOpacity);
      parts.happyL?.setAttribute("opacity", arcOpacity);
      parts.happyR?.setAttribute("opacity", arcOpacity);

      // Brows.
      let browY = -0.4;
      if (isListening) browY = -2.6;
      else if (isThinking) browY = -2;
      else if (isCalm) browY = 1.5;
      else if (happy) browY = -2.4;
      else if (isSpeaking) browY = -1 + Math.sin(t * 5.2) * 0.6;
      parts.browL?.setAttribute(
        "transform",
        `translate(0 ${round2(browY + (isThinking ? -1 : 0))}) rotate(${isThinking ? -4 : 0} 95 106)`,
      );
      parts.browR?.setAttribute(
        "transform",
        `translate(0 ${round2(browY + (isThinking ? 1.2 : 0))}) rotate(${isThinking ? -2 : 0} 145 106)`,
      );

      // Blush.
      let blush = 0.22 + (breath + 1) * 0.02;
      if (isListening) blush = 0.36;
      else if (isThinking) blush = 0.28;
      else if (isSpeaking) blush = 0.3;
      else if (isCalm) blush = 0.24;
      else if (happy) blush = held ? 0.7 : 0.6;
      parts.blushL?.setAttribute("opacity", round2(blush).toString());
      parts.blushR?.setAttribute("opacity", round2(blush).toString());

      // Mouth: smile, open delight, or lip-sync while speaking.
      let open = 0;
      let smileOpacity = 1;
      let mouthX = 1;
      if (happy) {
        open = held ? 0.85 : 0.74;
        smileOpacity = 0;
        mouthX = 1.22;
      } else if (isSpeaking) {
        const carrier = 0.55 + 0.45 * Math.abs(Math.sin(t * 3.3));
        open = clamp1((0.5 + 0.5 * Math.sin(t * 19 + Math.sin(t * 6.7) * 2.2)) * 1.5 - 0.12) * carrier;
        if (open < 0.14) {
          open = 0;
          smileOpacity = 1;
        } else {
          smileOpacity = 0;
        }
      }
      parts.mouthSmile?.setAttribute("opacity", smileOpacity.toString());
      parts.mouthSmile?.setAttribute(
        "transform",
        isCalm ? "translate(120 160) scale(0.9 0.72)" : isListening ? "translate(120 160) scale(0.95 0.9)" : "translate(120 160)",
      );
      parts.mouthOpen?.setAttribute("opacity", open > 0 ? "1" : "0");
      parts.mouthOpen?.setAttribute(
        "transform",
        `translate(120 161) scale(${mouthX} ${Math.max(0.05, open).toFixed(3)})`,
      );

      // Sparkles.
      const sparkBase = happy
        ? 1
        : isListening
          ? 0.85
          : isSpeaking
            ? 0.55
            : isThinking
              ? 0.4
              : isCalm
                ? 0.14
                : 0.45;
      SPARKLES.forEach((spark, index) => {
        const el = parts.sparkles[index];
        if (!el) return;
        const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * (2.6 + index * 0.5) + index * 1.9));
        const scale = spark.s * (happy ? 0.8 + twinkle * 0.7 : 0.55 + twinkle * 0.55);
        el.setAttribute("transform", `translate(${spark.x} ${spark.y}) scale(${scale.toFixed(3)})`);
        el.setAttribute("opacity", (sparkBase * twinkle).toFixed(3));
      });
    };

    if (!animated || prefersReduced) {
      paint(0, 0, 0, false);
      return;
    }

    let raf = 0;
    let disposed = false;
    let lookX = 0;
    let lookY = 0;
    let targetX = 0;
    let targetY = 0;
    let nextBlink = 2200 + Math.random() * 2600;
    let blinkStart = 0;
    let lastPaint = -Infinity;
    let prev = performance.now();

    const onPointerMove = (event: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0) return;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      targetX = clamp1((event.clientX - centerX) / Math.max(160, window.innerWidth * 0.2));
      targetY = clamp1((event.clientY - centerY) / Math.max(160, window.innerHeight * 0.2));
    };

    if (state !== "thinking") window.addEventListener("pointermove", onPointerMove, { passive: true });

    const frame = (now: number) => {
      if (disposed) return;
      const dt = Math.min(64, Math.max(0, now - prev));
      prev = now;

      if (state !== "thinking") {
        const ease = 1 - Math.exp(-dt / 110);
        lookX += (targetX - lookX) * ease;
        lookY += (targetY - lookY) * ease;
      }

      if (blinkStart === 0 && now >= nextBlink) blinkStart = now;
      const blinking = blinkStart !== 0 && now - blinkStart < BLINK_MS;
      if (blinkStart !== 0 && !blinking) {
        blinkStart = 0;
        nextBlink = now + 2200 + Math.random() * 2800;
      }

      if (now - lastPaint >= FRAME_MS) {
        lastPaint = now;
        paint(now, lookX, lookY, blinking);
      }
      raf = requestAnimationFrame(frame);
    };

    paint(prev, 0, 0, false);
    lastPaint = prev;
    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [state, animated, prefersReduced, reaction]);

  const art = <CharacterSvg svgRef={svgRef} uid={uid} variant={variant} />;

  if (interactive) {
    return (
      <button
        type="button"
        onClick={handleClick}
        onPointerDown={beginPointer}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onLostPointerCapture={endPointer}
        onContextMenu={(event) => event.preventDefault()}
        aria-label={label ?? INTERACTIVE_LABEL}
        className={cn("mchar mchar--interactive", className)}
        data-state={state}
        data-reaction={reaction ?? "none"}
      >
        {art}
      </button>
    );
  }

  if (decorative) {
    return (
      <span aria-hidden="true" className={cn("mchar", className)} data-state={state}>
        {art}
      </span>
    );
  }

  return (
    <span role="img" aria-label={label ?? DEFAULT_LABELS[state]} className={cn("mchar", className)} data-state={state}>
      {art}
    </span>
  );
}
