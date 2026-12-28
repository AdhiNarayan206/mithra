import {
  CHAT_INTENTS,
  GENERIC_QUICK_REPLY_INTENTS,
  GENERIC_REPLY,
  type MockAnswer,
  type MockIntent,
  type MockSourceSeed,
} from "@/data/mock/chat";
import { RESOURCE_ITEMS } from "@/data/mock/resources";
import { WELLBEING_ITEMS } from "@/data/mock/wellbeing";
import { detectCrisisLanguage } from "@/lib/safety/crisis-keywords";
import type {
  ChatSendInput,
  ChatStreamEvent,
  ChatTurn,
  SourceRef,
} from "@/services/types";
import { assertNotAborted, delay, MOCK_LATENCY } from "@/services/mock/helpers";

export interface ChatStreamOptions {
  signal?: AbortSignal;
}

export interface ChatService {
  /**
   * Streams a reply as semantic events. The UI never imports mock scripts directly,
   * so a RAG backend adapter can implement this same interface later.
   */
  streamReply(input: ChatSendInput, options?: ChatStreamOptions): AsyncIterable<ChatStreamEvent>;
}

type RoutedReply =
  | { kind: "crisis" }
  | {
      kind: "reply";
      intentId: string;
      stage: "clarify" | "answer" | "general";
      text: string;
      quickReplies?: string[];
      answer?: MockAnswer;
    };

function lastAssistantTurn(history: ChatTurn[]): ChatTurn | undefined {
  for (let index = history.length - 1; index >= 0; index -= 1) {
    const turn = history[index];
    if (turn?.role === "assistant" && turn.stage) return turn;
  }
  return undefined;
}

function answerFor(intent: MockIntent, option: string): MockAnswer {
  return intent.answers[option] ?? intent.answers[intent.fallbackOption] ?? Object.values(intent.answers)[0]!;
}

function resolveIntent(text: string): MockIntent | undefined {
  return CHAT_INTENTS.find((intent) => intent.patterns.some((pattern) => pattern.test(text)));
}

function routeMessage(input: ChatSendInput): RoutedReply {
  const text = input.text.trim();
  const previous = lastAssistantTurn(input.history);

  // DEMO SAFETY PLACEHOLDER: keyword matching is intentionally isolated in lib/safety.
  // The UI reacts to the `crisis` event, so a real backend can replace this routing.
  if (detectCrisisLanguage(text)) {
    return { kind: "crisis" };
  }

  // The user tapped an answer to a clarifying question.
  if (previous?.stage === "clarify" && previous.intent) {
    const pendingIntent = CHAT_INTENTS.find((intent) => intent.id === previous.intent);
    if (pendingIntent && previous.quickReplies?.includes(text)) {
      return {
        kind: "reply",
        intentId: pendingIntent.id,
        stage: "answer",
        text: answerFor(pendingIntent, text).text,
        answer: answerFor(pendingIntent, text),
      };
    }
  }

  // A tappable starter from the generic reply maps onto a specific intent.
  const mappedIntentId = GENERIC_QUICK_REPLY_INTENTS[text];
  const intent = mappedIntentId
    ? CHAT_INTENTS.find((item) => item.id === mappedIntentId)
    : resolveIntent(text);

  if (!intent) {
    return {
      kind: "reply",
      intentId: "general",
      stage: "general",
      text: GENERIC_REPLY.text,
      quickReplies: GENERIC_REPLY.quickReplies,
      answer: GENERIC_REPLY,
    };
  }

  // If they replied to this intent's clarifying question in their own words,
  // use the fallback option instead of asking the same question twice.
  if (previous?.stage === "clarify" && previous.intent === intent.id) {
    const answer = answerFor(intent, intent.fallbackOption);
    return {
      kind: "reply",
      intentId: intent.id,
      stage: "answer",
      text: answer.text,
      answer,
    };
  }

  return {
    kind: "reply",
    intentId: intent.id,
    stage: "clarify",
    text: intent.clarify.question,
    quickReplies: intent.clarify.options,
  };
}

function resolveSources(seeds: MockSourceSeed[]): SourceRef[] {
  return seeds.flatMap((seed) => {
    if (seed.library === "wellbeing") {
      const item = WELLBEING_ITEMS.find((entry) => entry.slug === seed.slug);
      if (!item) return [];
      return [
        {
          slug: item.slug,
          title: item.title,
          kindLabel: item.kind.charAt(0).toUpperCase() + item.kind.slice(1),
          meta: `${item.readMinutes} min read · Sample`,
          href: `/wellbeing/${item.slug}`,
          isSample: true as const,
        },
      ];
    }

    const item = RESOURCE_ITEMS.find((entry) => entry.slug === seed.slug);
    if (!item) return [];
    return [
      {
        slug: item.slug,
        title: item.title,
        kindLabel: item.kind.charAt(0).toUpperCase() + item.kind.slice(1),
        meta: `${item.readMinutes} min read · Sample resource`,
        href: `/resources/${item.slug}`,
        isSample: true as const,
      },
    ];
  });
}

/** Split text into small chunks while preserving every character. */
function toStreamChunks(text: string): string[] {
  const tokens = text.match(/\S+\s*/g) ?? [text];
  const chunks: string[] = [];
  for (let index = 0; index < tokens.length; index += 2) {
    chunks.push(tokens.slice(index, index + 2).join(""));
  }
  return chunks;
}

function pauseForChunk(chunk: string): number {
  if (/[.!?]\s*$/.test(chunk)) return 80;
  if (/[,;:—]\s*$/.test(chunk)) return 42;
  return 22;
}

const mockChatService: ChatService = {
  async *streamReply(input, options) {
    const signal = options?.signal;
    assertNotAborted(signal);

    const routed = routeMessage(input);

    if (routed.kind === "crisis") {
      // Deliberately NOT a normal assistant reply. The UI replaces this with a calm support panel.
      yield { type: "crisis" };
      yield { type: "done" };
      return;
    }

    yield { type: "meta", intent: routed.intentId, stage: routed.stage };
    yield { type: "status", status: "thinking" };
    await delay(MOCK_LATENCY.chatThink, signal);

    for (const chunk of toStreamChunks(routed.text)) {
      assertNotAborted(signal);
      yield { type: "chunk", text: chunk };
      await delay(pauseForChunk(chunk), signal);
    }

    if (routed.quickReplies?.length) {
      yield { type: "quickReplies", replies: routed.quickReplies };
    }

    if (routed.answer) {
      const sources = resolveSources(routed.answer.sourceSeeds);
      if (sources.length > 0) yield { type: "sources", sources };
      if (routed.answer.nextSteps.length > 0) {
        yield { type: "nextSteps", steps: routed.answer.nextSteps };
      }
    }

    yield { type: "done" };
  },
};

/**
 * BACKEND HANDOFF POINT
 * Replace `mockChatService` with an SSE/fetch adapter that implements `ChatService`
 * and maps RAG backend events to `ChatStreamEvent`. The chat UI needs no changes.
 */
export const chatService: ChatService = mockChatService;
