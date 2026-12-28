"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  HeartHandshake,
  Library,
  LockKeyhole,
  MessageSquareText,
  PenLine,
  RefreshCw,
  ShieldAlert,
  Square,
  Timer,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { MithraCharacter, type MithraCharacterState } from "@/components/companion/MithraCharacter";
import { MithraStage } from "@/components/companion/MithraStage";
import { VoiceWave } from "@/components/companion/VoiceWave";
import { CrisisSupportPanel } from "@/components/safety/CrisisSupportPanel";
import { SourceStack } from "@/components/chat/SourceStack";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/layout/PageIntro";
import { HELPLINES, SHORT_AI_NOTE } from "@/lib/constants/site";
import { cn, createId, isAbortError } from "@/lib/utils";
import { chatService } from "@/services";
import type { ChatMessage, ChatTurn, NextStepIcon, QuickActionIcon } from "@/services/types";

const STARTER_PROMPTS = [
  { label: "Exam stress", prompt: "Exams are stressing me out" },
  { label: "Can't sleep", prompt: "I can't sleep" },
  { label: "Friendship", prompt: "A friendship feels off" },
  { label: "Feeling off", prompt: "I just feel off today" },
];

const SIDEBAR_PROMPTS = [
  { label: "I'm scared of failing this semester", icon: "book" as QuickActionIcon },
  { label: "I keep comparing myself to everyone", icon: "chat" as QuickActionIcon },
  { label: "I feel lonely even around people", icon: "support" as QuickActionIcon },
];

const NEXT_STEP_ICONS: Record<NextStepIcon, LucideIcon> = {
  wind: Wind,
  book: BookOpen,
  message: MessageSquareText,
  support: HeartHandshake,
  library: Library,
  timer: Timer,
  pen: PenLine,
};

const PROMPT_ICONS: Record<QuickActionIcon, LucideIcon> = {
  chat: MessageSquareText,
  wind: Wind,
  book: BookOpen,
  support: HeartHandshake,
  library: Library,
};

function buildTurns(messages: ChatMessage[]): ChatTurn[] {
  return messages
    .filter((message) => message.role !== "crisis" && !message.error && message.content.trim().length > 0)
    .map((message) => ({
      role: message.role,
      content: message.content,
      quickReplies: message.quickReplies,
      intent: message.intent,
      stage: message.stage,
    }));
}

function MessageBody({ content, streaming }: { content: string; streaming?: boolean }) {
  const blocks = content.split(/\n{2,}/).filter((block) => block.trim().length > 0);

  return (
    <div className="space-y-3">
      {blocks.map((block, blockIndex) => {
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
        const isList = lines.length > 0 && lines.every((line) => line.startsWith("• "));
        if (isList) {
          return (
            <ul key={blockIndex} className="space-y-2">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex} className="flex gap-2.5 text-body-md text-on-surface">
                  <span className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-on-surface" aria-hidden="true" />
                  <span>{line.replace(/^•\s*/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={blockIndex} className="text-body-md text-on-surface">
            {lines.join(" ")}
          </p>
        );
      })}
      {streaming && content.length > 0 && (
        <span
          className="ml-0.5 inline-block h-4 w-1.5 animate-pulse rounded-[1px] bg-primary align-middle"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <span className="inline-flex items-center gap-2 py-0.5">
      <span className="sr-only">Mithra is typing</span>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <span className="size-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.3s]" />
        <span className="size-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.15s]" />
        <span className="size-1.5 animate-bounce rounded-full bg-muted" />
      </span>
    </span>
  );
}

function NextStepCards({ steps }: { steps: ChatMessage["nextSteps"] }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div className="mt-4">
      <p className="eyebrow">A next step, if it helps</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {steps.map((step) => {
          const Icon = NEXT_STEP_ICONS[step.icon];
          return (
            <li key={step.id} className="min-w-0">
              <Link
                href={step.href}
                className="group flex h-full items-start gap-3 rounded-md border border-secondary/15 bg-neutral p-3.5 transition-[border-color,background-color] duration-200 hover:border-secondary/40 hover:bg-surface"
              >
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-secondary/15 bg-surface text-on-surface"
                  aria-hidden="true"
                >
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-sans text-[0.9375rem] leading-snug font-medium text-on-surface">
                    {step.title}
                  </span>
                  <span className="mt-1 block text-body-sm text-muted">{step.description}</span>
                  <span className="mt-2 inline-flex items-center gap-1.5 font-sans text-label-sm font-semibold tracking-[0.04em] text-on-surface uppercase">
                    {step.ctaLabel}
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ChatSidePanel({ onPrompt }: { onPrompt: (prompt: string) => void }) {
  return (
    <aside className="hidden space-y-4 xl:block" aria-label="About chatting with Mithra">
      <div className="rounded-md border border-secondary/15 bg-surface p-5">
        <p className="eyebrow">Before you start</p>
        <h2 className="mt-2 font-sans text-headline-sm text-on-surface">
          A companion, not a clinician.
        </h2>
        <p className="mt-2 text-body-sm text-muted">
          Mithra is an AI, not a therapist. It can be wrong and can&apos;t diagnose.
        </p>
        <Link
          href="/privacy#limits"
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-body-sm font-medium text-on-surface underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
        >
          Read the limits
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="rounded-md border border-secondary/12 bg-neutral p-5">
        <div className="flex items-center gap-2.5">
          <span
            className="grid size-9 place-items-center rounded-full border border-secondary/15 bg-surface text-on-surface"
            aria-hidden="true"
          >
            <LockKeyhole className="size-4" />
          </span>
          <h2 className="font-sans text-[1.125rem] leading-snug font-medium text-on-surface">
            Nothing is saved
          </h2>
        </div>
        <p className="mt-3 text-body-sm text-muted">
          Kept in memory only. Reloading or closing the tab clears it.
        </p>
      </div>

      <div className="dark-surface rounded-md bg-secondary p-5 text-neutral">
        <p className="eyebrow flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          If you need a person now
        </p>
        <div className="mt-4 space-y-3">
          <a
            href={HELPLINES.teleManas.tel}
            className="group flex items-baseline justify-between gap-3 rounded-sm"
          >
            <span className="text-body-sm text-neutral/75">
              Tele-MANAS
              <span className="block text-label-sm text-neutral/55">Free · 24/7 · India</span>
            </span>
            <span className="font-sans text-[1.75rem] leading-none font-medium text-neutral underline decoration-neutral/30 underline-offset-4 group-hover:text-primary group-hover:decoration-primary">
              14416
            </span>
          </a>
          <a
            href={HELPLINES.emergency.tel}
            className="group flex items-baseline justify-between gap-3 rounded-sm border-t border-neutral/15 pt-3"
          >
            <span className="text-body-sm text-neutral/75">
              Emergency
              <span className="block text-label-sm text-neutral/55">Immediate danger</span>
            </span>
            <span className="font-sans text-[1.75rem] leading-none font-medium text-neutral underline decoration-neutral/30 underline-offset-4 group-hover:text-primary group-hover:decoration-primary">
              112
            </span>
          </a>
        </div>
      </div>

      <div className="rounded-md border border-secondary/15 bg-surface p-5">
        <p className="eyebrow">Not sure where to start?</p>
        <ul className="mt-2 space-y-1">
          {SIDEBAR_PROMPTS.map((prompt) => {
            const Icon = PROMPT_ICONS[prompt.icon];
            return (
              <li key={prompt.label}>
                <button
                  type="button"
                  onClick={() => onPrompt(prompt.label)}
                  className="group flex min-h-11 w-full items-start gap-2.5 rounded-sm px-1 py-2 text-left text-body-sm text-on-surface transition-colors duration-200 hover:text-on-surface/70"
                >
                  <Icon className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
                  <span className="underline decoration-secondary/25 underline-offset-4 group-hover:decoration-secondary">
                    {prompt.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

export function ChatView({ initialQuestion = "" }: { initialQuestion?: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [phase, setPhase] = useState<"idle" | "listening" | "thinking" | "writing">("idle");
  const [announcement, setAnnouncement] = useState("");

  const abortRef = useRef<AbortController | null>(null);
  const runIdRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const handledQueryRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    // Only follow the conversation once a message exists; scrolling the empty
    // state on mount would hide the top of the welcome card.
    if (messages.length === 0) return;
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, busy]);

  const runReply = useCallback(async (turns: ChatTurn[], text: string) => {
    const runId = ++runIdRef.current;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const assistantId = createId("assistant");
    let sourceCount = 0;
    let hasQuickReplies = false;

    setBusy(true);
    setPhase("thinking");
    setAnnouncement("Mithra is thinking.");

    const upsertAssistant = (updater: (message: ChatMessage) => ChatMessage) => {
      setMessages((previous) => {
        const exists = previous.some((message) => message.id === assistantId);
        if (exists) {
          return previous.map((message) => (message.id === assistantId ? updater(message) : message));
        }
        return [
          ...previous,
          updater({
            id: assistantId,
            role: "assistant",
            content: "",
            isStreaming: true,
          }),
        ];
      });
    };

    try {
      for await (const event of chatService.streamReply({ history: turns, text }, { signal: controller.signal })) {
        if (runIdRef.current !== runId) return;

        switch (event.type) {
          case "meta":
            upsertAssistant((message) => ({
              ...message,
              intent: event.intent,
              stage: event.stage,
            }));
            break;
          case "status":
            setPhase(event.status === "writing" ? "writing" : "thinking");
            break;
          case "chunk":
            setPhase("writing");
            upsertAssistant((message) => ({
              ...message,
              isStreaming: true,
              content: message.content + event.text,
            }));
            break;
          case "quickReplies":
            hasQuickReplies = true;
            upsertAssistant((message) => ({ ...message, quickReplies: event.replies }));
            break;
          case "sources":
            sourceCount = event.sources.length;
            upsertAssistant((message) => ({ ...message, sources: event.sources }));
            break;
          case "nextSteps":
            upsertAssistant((message) => ({ ...message, nextSteps: event.steps }));
            break;
          case "crisis":
            // The normal assistant reply is abandoned; the calm support panel replaces it.
            setMessages((previous) => [
              ...previous.filter((message) => message.id !== assistantId),
              { id: createId("crisis"), role: "crisis", content: "" },
            ]);
            setPhase("idle");
            setBusy(false);
            setAnnouncement("Support options are shown below your message.");
            return;
          case "error":
            upsertAssistant((message) => ({
              ...message,
              isStreaming: false,
              error: true,
              content:
                event.message ||
                "I couldn't finish that reply. It's not something you did — the demo service may have hiccuped.",
              retryText: text,
            }));
            setAnnouncement("Mithra's reply was interrupted. You can try again.");
            break;
          case "done":
            upsertAssistant((message) => ({ ...message, isStreaming: false }));
            setAnnouncement(
              `Mithra replied.${sourceCount > 0 ? " Sample sources and next steps are under the reply." : ""}${
                hasQuickReplies ? " Suggested replies are available." : ""
              }`,
            );
            break;
        }
      }
    } catch (error: unknown) {
      if (runIdRef.current !== runId) return;
      if (isAbortError(error) || controller.signal.aborted) return;
      upsertAssistant((message) => ({
        ...message,
        isStreaming: false,
        error: true,
        content:
          "I couldn't finish that reply. It's not something you did — the demo service may have hiccuped.",
        retryText: text,
      }));
      setAnnouncement("Mithra's reply was interrupted. You can try again.");
    } finally {
      if (runIdRef.current === runId) {
        abortRef.current = null;
        setBusy(false);
        setPhase("idle");
      }
    }
  }, []);

  const sendMessage = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      const userMessage: ChatMessage = { id: createId("user"), role: "user", content: text };
      const turns: ChatTurn[] = [...buildTurns(messages), { role: "user", content: text }];
      setMessages((previous) => [...previous, userMessage]);
      setInput("");
      if (textareaRef.current) textareaRef.current.style.height = "auto";
      void runReply(turns, text);
    },
    [busy, messages, runReply],
  );

  const sendRef = useRef(sendMessage);
  useEffect(() => {
    sendRef.current = sendMessage;
  }, [sendMessage]);

  // Deep links such as /chat?q=... (from suggestions and Wellbeing cards) send once.
  useEffect(() => {
    const question = initialQuestion.trim();
    if (!question) {
      handledQueryRef.current = null;
      return;
    }
    if (handledQueryRef.current === question) return;
    handledQueryRef.current = question;
    sendRef.current(question);
  }, [initialQuestion]);

  const stopReply = useCallback(() => {
    const controller = abortRef.current;
    if (!controller) return;
    runIdRef.current += 1;
    controller.abort();
    abortRef.current = null;
    setMessages((previous) =>
      previous
        .filter((message) => !(message.isStreaming && message.content.length === 0))
        .map((message) => (message.isStreaming ? { ...message, isStreaming: false } : message)),
    );
    setBusy(false);
    setPhase("idle");
    setAnnouncement("Reply stopped.");
  }, []);

  const retryMessage = useCallback(
    (message: ChatMessage) => {
      if (busy) return;
      const retryText = message.retryText?.trim();
      if (!retryText) return;
      const withoutFailed = messages.filter((item) => item.id !== message.id);
      setMessages(withoutFailed);
      const turns = buildTurns(withoutFailed);
      const lastUser = [...withoutFailed].reverse().find((item) => item.role === "user");
      if (!lastUser) return;
      void runReply(turns, retryText);
    },
    [busy, messages, runReply],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    sendMessage(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (!busy) sendMessage(input);
    }
  }

  const typing = !busy && input.trim().length > 0;
  const characterState: MithraCharacterState = busy
    ? phase === "writing"
      ? "speaking"
      : "thinking"
    : typing
      ? "listening"
      : messages.length > 0
        ? "calm"
        : "idle";
  const speaking = busy && phase === "writing";
  const statusLabel = busy
    ? speaking
      ? "Speaking…"
      : "Thinking…"
    : typing
      ? "Listening…"
      : messages.length > 0
        ? "Here with you"
        : "Awake";

  const showEmptyState = messages.length === 0 && !busy;

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Below lg the chat workspace takes the remaining viewport, so the longer
          intro is reserved for lg up where there is room for it. */}
      <PageIntro
        eyebrow="Chat"
        title="Talk it through"
        description="Say it however it comes out. Mithra listens and offers one small next step."
        descriptionClassName="hidden lg:block"
      />

      <div className="mt-6 grid gap-6 lg:mt-5 xl:grid-cols-[minmax(0,1fr)_19rem] xl:items-start">
        <section
          aria-label="Chat with Mithra"
          className="flex h-[calc(100dvh-16.25rem)] min-h-[24rem] flex-col overflow-hidden rounded-lg border border-secondary/15 bg-neutral md:h-[calc(100dvh-16.5rem)] lg:h-[calc(100dvh-21rem)] lg:min-h-[35rem]"
        >
          {/* Chat header */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-secondary/10 bg-surface/60 px-4 py-2.5 md:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="block size-10 shrink-0 overflow-hidden rounded-full border border-secondary/15 bg-secondary"
                aria-hidden="true"
              >
                <MithraCharacter state={characterState} variant="face" />
              </span>
              <div className="min-w-0">
                <p className="font-sans text-[1.0625rem] leading-tight font-medium text-on-surface">
                  Mithra
                </p>
                <p
                  className="mt-0.5 flex items-center gap-1.5 font-sans text-[0.6875rem] leading-4 font-semibold tracking-[0.07em] text-muted uppercase"
                  aria-live="polite"
                >
                  <span className="truncate">{statusLabel}</span>
                  {speaking && <VoiceWave active bars={4} className="shrink-0" />}
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-secondary/20 px-3 py-1 font-sans text-[0.6875rem] font-semibold tracking-[0.06em] text-muted uppercase">
              AI · Demo
            </span>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className={cn(
              "min-h-0 flex-1 overflow-y-auto px-4 md:px-6",
              showEmptyState ? "py-2 md:py-3" : "py-5 md:py-6",
            )}
          >
            <p className="sr-only" role="status" aria-live="polite">
              {announcement}
            </p>

            {showEmptyState ? (
              <div className="flex min-h-full flex-col justify-center py-1 sm:py-2">
                <div className="mx-auto flex w-full max-w-xl items-center gap-3.5 text-left sm:gap-5">
                  <div className="w-[6.25rem] shrink-0 sm:w-[10.5rem]">
                    <MithraStage state="idle" variant="welcome" interactive>
                      <p className="pointer-events-none absolute top-1.5 left-2 z-[2] flex items-center gap-1.5 font-sans text-[0.5625rem] leading-3 font-semibold tracking-[0.09em] text-neutral/80 uppercase sm:text-[0.625rem]">
                        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                        Awake
                      </p>
                    </MithraStage>
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-sans text-[1.5rem] leading-tight font-semibold text-on-surface sm:text-headline-md">
                      Hi, I&apos;m Mithra.
                    </h2>
                    <p className="mt-1.5 max-w-md text-body-sm text-muted md:text-body-md">
                      You don&apos;t need the right words. Pick one below, or just start typing.
                    </p>
                    <p className="mt-2 hidden font-sans text-[0.75rem] leading-4 font-medium text-muted sm:block">
                      Tap to say hi · hold to pat
                    </p>
                  </div>
                </div>
                <div
                  className="mt-3 grid w-full grid-cols-2 gap-2 sm:mx-auto sm:mt-4 sm:max-w-md"
                  role="group"
                  aria-label="Conversation starters"
                >
                  {STARTER_PROMPTS.map((starter) => (
                    <button
                      key={starter.prompt}
                      type="button"
                      onClick={() => sendMessage(starter.prompt)}
                      className="min-h-11 rounded-full border border-secondary/20 bg-surface px-3 py-2 font-sans text-label-md font-semibold text-on-surface transition-[background-color,border-color] duration-200 hover:border-secondary hover:bg-tertiary"
                    >
                      {starter.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div role="log" aria-label="Conversation with Mithra" className="space-y-5">
                {messages.map((message, index) => {
                  const isLast = index === messages.length - 1;
                  const showQuickReplies =
                    !busy &&
                    isLast &&
                    message.role === "assistant" &&
                    !message.error &&
                    !message.isStreaming &&
                    Boolean(message.quickReplies?.length);

                  if (message.role === "crisis") {
                    return <CrisisSupportPanel key={message.id} />;
                  }

                  if (message.role === "user") {
                    return (
                      <div key={message.id} className="flex justify-end">
                        <div className="max-w-[88%] rounded-lg rounded-br-sm bg-secondary px-4 py-3 text-body-md text-neutral md:max-w-[75%]">
                          <span className="sr-only">You said: </span>
                          {message.content}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={message.id} className="flex items-start gap-3">
                      <span className="hidden shrink-0 sm:block" aria-hidden="true">
                        <span className="block size-9 overflow-hidden rounded-full border border-secondary/15 bg-secondary">
                          <MithraCharacter
                            state={message.isStreaming ? "speaking" : "calm"}
                            variant="face"
                            animated={false}
                          />
                        </span>
                      </span>
                      <div className="min-w-0 max-w-[42rem] flex-1">
                        <div
                          className={cn(
                            "rounded-lg rounded-tl-sm border px-4 py-3.5 md:px-5 md:py-4",
                            message.error
                              ? "border-error/30 bg-surface"
                              : "border-secondary/12 bg-surface",
                          )}
                        >
                          {message.isStreaming && message.content.length === 0 ? (
                            <TypingIndicator />
                          ) : (
                            <>
                              {message.error ? (
                                <div role="alert">
                                  <p className="font-sans text-label-sm tracking-[0.06em] text-error-text uppercase">
                                    Reply interrupted
                                  </p>
                                  <p className="mt-2 text-body-md text-on-surface">{message.content}</p>
                                  <Button
                                    variant="secondary"
                                    onClick={() => retryMessage(message)}
                                    className="mt-4 min-h-11 px-5 py-2.5 text-label-sm"
                                    leftIcon={<RefreshCw className="size-4" aria-hidden="true" />}
                                  >
                                    Try that reply again
                                  </Button>
                                </div>
                              ) : (
                                <MessageBody content={message.content} streaming={message.isStreaming} />
                              )}
                            </>
                          )}

                          {!message.error && message.sources && message.sources.length > 0 && (
                            <div className="mt-4">
                              <SourceStack sources={message.sources} />
                            </div>
                          )}

                          {!message.error && <NextStepCards steps={message.nextSteps} />}
                        </div>

                        {showQuickReplies && message.quickReplies && (
                          <div className="mt-3" role="group" aria-label="Suggested replies">
                            <p className="eyebrow">You can reply with one tap</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {message.quickReplies.map((reply) => (
                                <button
                                  key={reply}
                                  type="button"
                                  onClick={() => sendMessage(reply)}
                                  className="min-h-11 rounded-full border border-secondary/25 bg-neutral px-4 py-2 font-sans text-label-md font-semibold text-on-surface transition-[background-color,border-color] duration-200 hover:border-secondary hover:bg-primary"
                                >
                                  {reply}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {busy && !messages.some((message) => message.isStreaming) && (
                  <div className="flex items-start gap-3">
                    <span className="hidden shrink-0 sm:block" aria-hidden="true">
                      <span className="block size-9 overflow-hidden rounded-full border border-secondary/15 bg-secondary">
                        <MithraCharacter state="thinking" variant="face" animated={false} />
                      </span>
                    </span>
                    <div className="flex items-center gap-2 rounded-lg rounded-tl-sm border border-secondary/12 bg-surface px-4 py-3.5">
                      <TypingIndicator />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Composer */}
          <form onSubmit={handleSubmit} className="shrink-0 border-t border-secondary/10 bg-neutral p-3 md:p-4">
            <label htmlFor="chat-message" className="sr-only">
              Message Mithra
            </label>
            <div className="flex items-end gap-2 rounded-lg border border-secondary/20 bg-surface p-2 transition-colors duration-200 focus-within:border-secondary">
              <textarea
                id="chat-message"
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  const element = event.currentTarget;
                  element.style.height = "auto";
                  element.style.height = `${Math.min(element.scrollHeight, 128)}px`;
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a message…"
                maxLength={1200}
                className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-2 py-2.5 text-body-md text-on-surface placeholder:text-muted focus:outline-none"
                aria-describedby="chat-composer-hint"
              />
              {busy && (
                <button
                  type="button"
                  onClick={stopReply}
                  aria-label="Stop Mithra's reply"
                  title="Stop reply"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-secondary/25 text-on-surface transition-colors duration-200 hover:border-secondary hover:bg-neutral"
                >
                  <Square className="size-3.5 fill-current" aria-hidden="true" />
                </button>
              )}
              <button
                type="submit"
                disabled={busy || input.trim().length === 0}
                aria-label="Send message"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-neutral transition-[background-color,opacity] duration-200 hover:bg-secondary/85 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowUp className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1">
              <p id="chat-composer-hint" className="text-[0.75rem] leading-4 text-muted">
                <span className="hidden sm:inline">Enter to send · Shift + Enter for a new line · </span>
                Mithra can be wrong — it&apos;s an AI, not a therapist.
              </p>
              <span className="ml-auto hidden font-sans text-[0.6875rem] tracking-[0.04em] text-muted tabular-nums sm:inline">
                {input.length}/1200
              </span>
            </div>
          </form>
        </section>

        <ChatSidePanel onPrompt={sendMessage} />
      </div>

      {/* Compact note for screens without the side panel */}
      <div className="mt-4 flex flex-col gap-2 rounded-md border border-secondary/12 bg-surface px-4 py-3 text-body-sm text-muted sm:flex-row sm:items-center sm:justify-between xl:hidden">
        <p className="flex items-start gap-2">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-on-surface" aria-hidden="true" />
          <span>{SHORT_AI_NOTE} Chats clear when you reload.</span>
        </p>
        <Link
          href="/privacy"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-medium text-on-surface underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
        >
          Privacy &amp; limits
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
