import type { Metadata } from "next";
import { ResourcesScreen } from "@/components/resources/ResourcesScreen";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Searchable sample guides, checklists, templates and toolkits for college life, academics and finding support.",
};

export default function ResourcesPage() {
  return <ResourcesScreen />;
}
