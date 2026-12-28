import { RESOURCE_ITEMS } from "@/data/mock/resources";
import type { ResourceCategory, ResourceItem, ResourceKind, ResourceQuery } from "@/services/types";
import { delay, MOCK_LATENCY } from "@/services/mock/helpers";

export interface ResourceFilterOption<T extends string> {
  id: T;
  label: string;
}

export interface ResourceService {
  list(query?: ResourceQuery, signal?: AbortSignal): Promise<ResourceItem[]>;
  getBySlug(slug: string, signal?: AbortSignal): Promise<ResourceItem | null>;
  getCategories(): ResourceFilterOption<ResourceCategory>[];
  getKinds(): ResourceFilterOption<ResourceKind>[];
}

export const RESOURCE_CATEGORIES: ResourceFilterOption<ResourceCategory>[] = [
  { id: "academic", label: "Academic" },
  { id: "college", label: "College life" },
  { id: "support", label: "Support" },
  { id: "wellbeing", label: "Wellbeing" },
];

export const RESOURCE_KINDS: ResourceFilterOption<ResourceKind>[] = [
  { id: "guide", label: "Guide" },
  { id: "checklist", label: "Checklist" },
  { id: "template", label: "Template" },
  { id: "toolkit", label: "Toolkit" },
];

function matchesText(item: ResourceItem, query: string): boolean {
  const haystack = [
    item.title,
    item.summary,
    item.tags.join(" "),
    item.kind,
    item.category,
    ...item.sections.flatMap((section) => [
      section.heading ?? "",
      ...(section.paragraphs ?? []),
      ...(section.bullets ?? []),
    ]),
  ]
    .join(" ")
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

/** Mock resource library service (sample data only). */
export const resourcesService: ResourceService = {
  async list(query = {}, signal) {
    await delay(MOCK_LATENCY.list, signal);

    return RESOURCE_ITEMS.filter((item) => {
      if (query.category && item.category !== query.category) return false;
      if (query.kind && item.kind !== query.kind) return false;
      if (query.query?.trim() && !matchesText(item, query.query.trim())) return false;
      return true;
    });
  },

  async getBySlug(slug, signal) {
    await delay(MOCK_LATENCY.detail, signal);
    return RESOURCE_ITEMS.find((item) => item.slug === slug) ?? null;
  },

  getCategories() {
    return RESOURCE_CATEGORIES;
  },

  getKinds() {
    return RESOURCE_KINDS;
  },
};
