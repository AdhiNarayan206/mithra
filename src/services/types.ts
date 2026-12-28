/**
 * Shared contract between the UI and the service layer.
 * UI components import these types and the service objects in `src/services/index.ts`.
 * Nothing here talks to the network yet; see README for backend handoff notes.
 */

export type CompanionState = "idle" | "listening" | "thinking" | "breathing" | "happy" | "calm";

export type MoodId = "low" | "heavy" | "okay" | "good" | "bright";

export type MoodPanelTone = "dark" | "surface" | "neutral" | "primary";

export interface MoodOption {
  id: MoodId;
  label: string;
  feeling: string;
  description: string;
  companionState: CompanionState;
  panelTone: MoodPanelTone;
}

export type TopicId = "exams" | "sleep" | "relationships" | "focus" | "belonging" | "money" | "body";

export interface TopicOption {
  id: TopicId;
  label: string;
}

export type ContentSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ContentKind = "guide" | "practice" | "perspective";

export interface ContentAction {
  label: string;
  href: string;
}

export interface WellbeingItem {
  slug: string;
  title: string;
  summary: string;
  kind: ContentKind;
  readMinutes: number;
  moods: MoodId[];
  topics: TopicId[];
  sections: ContentSection[];
  tryThis?: ContentAction;
  chatPrompt: string;
  isSample: true;
}

export interface WellbeingQuery {
  mood?: MoodId | null;
  topic?: TopicId | null;
  query?: string;
}

export type ResourceCategory = "academic" | "college" | "support" | "wellbeing";
export type ResourceKind = "guide" | "checklist" | "toolkit" | "template";

export interface ResourceItem {
  slug: string;
  title: string;
  summary: string;
  category: ResourceCategory;
  kind: ResourceKind;
  tags: string[];
  readMinutes: number;
  updatedLabel: string;
  sections: ContentSection[];
  sourceNote: string;
  chatPrompt: string;
  isSample: true;
}

export interface ResourceQuery {
  query?: string;
  category?: ResourceCategory | null;
  kind?: ResourceKind | null;
}

export type SuggestionKind = "talk" | "practice" | "read" | "support" | "library";

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  durationLabel: string;
  kind: SuggestionKind;
  href: string;
  ctaLabel: string;
}

export type QuickActionIcon = "chat" | "wind" | "book" | "support" | "library";

export interface QuickAction {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: QuickActionIcon;
}

/* ------------------------------------------------------------------ */
/* Chat                                                                */
/* ------------------------------------------------------------------ */

export type SourceKind = "guide" | "practice" | "perspective" | "resource";

export interface SourceRef {
  slug: string;
  title: string;
  kindLabel: string;
  meta: string;
  href: string;
  isSample: true;
}

export type NextStepIcon = "wind" | "book" | "message" | "support" | "library" | "timer" | "pen";

export interface NextStep {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: NextStepIcon;
}

export type ChatTurnRole = "user" | "assistant" | "crisis";

export interface ChatTurn {
  role: ChatTurnRole;
  content: string;
  quickReplies?: string[];
  quickRepliesUsed?: boolean;
  /** Used by the mock service to continue a clarifying question. */
  intent?: string;
  stage?: "clarify" | "answer" | "general";
}

export interface ChatMessage extends ChatTurn {
  id: string;
  sources?: SourceRef[];
  nextSteps?: NextStep[];
  isStreaming?: boolean;
  error?: boolean;
  /** Original text kept so a failed reply can be retried without retyping. */
  retryText?: string;
}

export interface ChatSendInput {
  history: ChatTurn[];
  text: string;
}

export type ChatStreamEvent =
  | { type: "meta"; intent: string; stage: "clarify" | "answer" | "general" }
  | { type: "status"; status: "thinking" | "reading" | "writing" }
  | { type: "chunk"; text: string }
  | { type: "quickReplies"; replies: string[] }
  | { type: "sources"; sources: SourceRef[] }
  | { type: "nextSteps"; steps: NextStep[] }
  | { type: "crisis" }
  | { type: "done" }
  | { type: "error"; message: string; retryable: boolean };

/* ------------------------------------------------------------------ */
/* Support Connect                                                     */
/* ------------------------------------------------------------------ */

export type CounsellorFormat = "online" | "in-person";

export interface Counsellor {
  id: string;
  name: string;
  role: string;
  focusAreas: string[];
  languages: string[];
  formats: CounsellorFormat[];
  nextAvailableLabel: string;
  bio: string;
  approach: string;
  isSample: true;
}

export interface AppointmentSlot {
  id: string;
  dayLabel: string;
  timeLabel: string;
  isSample: true;
}

export type AppointmentMode = "online" | "in-person";

export interface AppointmentRequestInput {
  counsellorId: string;
  preferredName: string;
  contact: string;
  mode: AppointmentMode;
  slotId: string;
  note?: string;
}

export type AppointmentStatus = "sample_received";

export interface AppointmentRequest {
  reference: string;
  status: AppointmentStatus;
  counsellor: Counsellor;
  slot: AppointmentSlot;
  input: AppointmentRequestInput;
  submittedAtLabel: string;
  isSample: true;
}
