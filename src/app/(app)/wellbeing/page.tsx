import type { Metadata } from "next";
import { WellbeingScreen } from "@/components/wellbeing/WellbeingScreen";

export const metadata: Metadata = {
  title: "Wellbeing Space",
  description:
    "Short sample readings by mood and topic for the in-between moments of college life.",
};

export default function WellbeingPage() {
  return <WellbeingScreen />;
}
