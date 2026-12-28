import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WellbeingDetail } from "@/components/wellbeing/WellbeingDetail";
import { wellbeingService } from "@/services";

interface WellbeingDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const items = await wellbeingService.list();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: WellbeingDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await wellbeingService.getBySlug(slug);
  if (!item) return { title: "Reading not found" };
  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function WellbeingDetailPage({ params }: WellbeingDetailPageProps) {
  const { slug } = await params;
  const item = await wellbeingService.getBySlug(slug);
  if (!item) notFound();
  return <WellbeingDetail item={item} />;
}
