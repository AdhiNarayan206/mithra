"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MithraCharacter, type MithraCharacterState, type MithraReaction } from "./MithraCharacter";
import { VoiceWave } from "./VoiceWave";

interface MithraStageProps {
  state: MithraCharacterState;
  /** landing = framed stage in the hero demo, welcome = chat empty state, cta = closing card. */
  variant?: "landing" | "welcome" | "cta";
  interactive?: boolean;
  /** Shows the animated voice waveform in the top-right corner (speaking). */
  wave?: boolean;
  label?: string;
  onReactionChange?: (reaction: MithraReaction | null) => void;
  className?: string;
  /** Overlay content (status pill, hint line) positioned inside the stage. */
  children?: ReactNode;
}

/**
 * MekaHime-style framed stage for the anime companion: a dark, softly glowing
 * panel with concentric rings, Mithra herself, an optional voice waveform and
 * room for a live status pill.
 */
export function MithraStage({
  state,
  variant = "landing",
  interactive = false,
  wave = false,
  label,
  onReactionChange,
  className,
  children,
}: MithraStageProps) {
  return (
    <div className={cn("mstage dark-surface", `mstage--${variant}`, className)} data-variant={variant}>
      <span className="mstage__glow" aria-hidden="true" />
      <span className="mstage__ring mstage__ring--a" aria-hidden="true" />
      <span className="mstage__ring mstage__ring--b" aria-hidden="true" />
      <span className="mstage__ring mstage__ring--c" aria-hidden="true" />
      <span className="mstage__dot mstage__dot--a" aria-hidden="true" />
      <span className="mstage__dot mstage__dot--b" aria-hidden="true" />
      <span className="mstage__dot mstage__dot--c" aria-hidden="true" />

      <div className="mstage__char">
        <MithraCharacter
          state={state}
          variant="bust"
          interactive={interactive}
          onReactionChange={onReactionChange}
          label={label}
        />
      </div>

      {wave && (
        <span className="mstage__wave" aria-hidden="true">
          <VoiceWave active bars={5} />
        </span>
      )}

      {children}
    </div>
  );
}
