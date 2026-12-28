import type { Metadata } from "next";
import { SupportView } from "@/components/support/SupportView";

export const metadata: Metadata = {
  title: "Support Connect",
  description:
    "Sample counsellor profiles and a demo appointment request for Support Connect. All counsellors, times and contacts are sample data; nothing is sent.",
};

export default function SupportPage() {
  return <SupportView />;
}
