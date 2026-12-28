"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { Skeleton } from "@/components/ui/skeleton";
import { ChatView } from "@/components/chat/ChatView";

function ChatFromQuery() {
  const searchParams = useSearchParams();
  return <ChatView initialQuestion={searchParams.get("q") ?? ""} />;
}

function ChatFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageIntro
        eyebrow="Chat"
        title="Talk it through"
        description="Say it however it comes out. Mithra listens, asks a gentle question when it helps, and points you to sample sources and small next steps."
      />
      <div
        role="status"
        aria-label="Loading chat"
        className="mt-6 flex h-[calc(100dvh-21rem)] min-h-[26rem] flex-col overflow-hidden rounded-lg border border-secondary/15 bg-neutral lg:h-[calc(100dvh-19rem)] lg:min-h-[31rem]"
      >
        <div className="flex items-center gap-3 border-b border-secondary/10 bg-surface/60 px-5 py-3">
          <Skeleton className="size-9 rounded-full" />
          <div>
            <Skeleton className="h-4 w-20" />
            <Skeleton className="mt-1.5 h-3 w-28" />
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center px-5">
          <Skeleton className="h-28 w-full max-w-md rounded-lg" />
        </div>
        <div className="border-t border-secondary/10 p-4">
          <Skeleton className="h-14 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ChatScreen() {
  return (
    <Suspense fallback={<ChatFallback />}>
      <ChatFromQuery />
    </Suspense>
  );
}
