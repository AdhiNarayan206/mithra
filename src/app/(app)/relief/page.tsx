import type { Metadata } from "next";
import { ReliefScreen } from "@/components/relief/ReliefScreen";

export const metadata: Metadata = {
  title: "Stress Relief",
  description:
    "Short calming tools for college students: 4-4-6 breathing, 5-4-3-2-1 grounding, a focus timer and a one-minute “let it drift” pause.",
};

export default function ReliefPage() {
  return <ReliefScreen />;
}
