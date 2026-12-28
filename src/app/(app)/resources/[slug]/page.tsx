import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resources/ResourceDetail";
import { resourcesService } from "@/services";

interface ResourceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const items = await resourcesService.list();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ResourceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await resourcesService.getBySlug(slug);
  if (!item) return { title: "Resource not found" };
  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const { slug } = await params;
  const item = await resourcesService.getBySlug(slug);
  if (!item) notFound();
  return <ResourceDetail item={item} />;
}
