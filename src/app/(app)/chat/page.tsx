import type { Metadata } from "next";
import { ChatScreen } from "@/components/chat/ChatScreen";

export const metadata: Metadata = {
  title: "Chat",
  description:
    "Talk things through with Mithra, an AI companion for college students. Not a therapist or an emergency service.",
};

export default function ChatPage() {
  return <ChatScreen />;
}
