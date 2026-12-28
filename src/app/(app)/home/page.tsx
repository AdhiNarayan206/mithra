import type { Metadata } from "next";
import { HomeView } from "@/components/home/HomeView";

export const metadata: Metadata = {
  title: "Home",
  description: "A gentle mood check-in, quick actions and suggestions for today.",
};

export default function HomePage() {
  return <HomeView />;
}
