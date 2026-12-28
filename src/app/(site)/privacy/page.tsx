import type { Metadata } from "next";
import { PrivacyContent } from "@/components/privacy/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy & About",
  description:
    "What Mithra keeps in memory, what it never collects, the limits of the AI, and which content is sample data. Real helplines: Tele-MANAS 14416 and 112.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
