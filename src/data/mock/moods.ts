import type { MoodOption, TopicOption } from "@/services/types";

/**
 * SAMPLE / UX COPY DATA.
 * Mood check-ins are never persisted; this file only defines the choices shown on screen.
 */
export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: "low",
    label: "Low",
    feeling: "I'm running on empty.",
    description: "Heavy, flat or close to tears.",
    companionState: "calm",
    panelTone: "dark",
  },
  {
    id: "heavy",
    label: "Heavy",
    feeling: "There's a lot on my mind.",
    description: "Anxious, overwhelmed or tense.",
    companionState: "calm",
    panelTone: "surface",
  },
  {
    id: "okay",
    label: "Okay",
    feeling: "I'm getting through the day.",
    description: "Somewhere in the middle.",
    companionState: "idle",
    panelTone: "neutral",
  },
  {
    id: "good",
    label: "Good",
    feeling: "I feel mostly steady.",
    description: "Calm enough to take things in.",
    companionState: "happy",
    panelTone: "surface",
  },
  {
    id: "bright",
    label: "Bright",
    feeling: "I have some energy today.",
    description: "Hopeful, light or up for a challenge.",
    companionState: "happy",
    panelTone: "primary",
  },
];

export const TOPIC_OPTIONS: TopicOption[] = [
  { id: "exams", label: "Exams" },
  { id: "sleep", label: "Sleep" },
  { id: "relationships", label: "Relationships" },
  { id: "focus", label: "Focus" },
  { id: "belonging", label: "Belonging" },
  { id: "money", label: "Money" },
  { id: "body", label: "Body image" },
];
