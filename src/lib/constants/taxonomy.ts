import type { MoodId, TopicId } from "@/services/types";

export const MOOD_IDS: readonly MoodId[] = ["low", "heavy", "okay", "good", "bright"];

export const MOOD_LABELS: Record<MoodId, string> = {
  low: "Low",
  heavy: "Heavy",
  okay: "Okay",
  good: "Good",
  bright: "Bright",
};

export const TOPIC_LABELS: Record<TopicId, string> = {
  exams: "Exams",
  sleep: "Sleep",
  relationships: "Relationships",
  focus: "Focus",
  belonging: "Belonging",
  money: "Money",
  body: "Body image",
};

export const TOPIC_IDS = Object.keys(TOPIC_LABELS) as TopicId[];

export function parseMoodId(value: string | null | undefined): MoodId | null {
  return value && (MOOD_IDS as readonly string[]).includes(value) ? (value as MoodId) : null;
}

export function parseTopicId(value: string | null | undefined): TopicId | null {
  return value && (TOPIC_IDS as readonly string[]).includes(value) ? (value as TopicId) : null;
}
