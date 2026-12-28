import { MOOD_OPTIONS, TOPIC_OPTIONS } from "@/data/mock/moods";
import { WELLBEING_ITEMS } from "@/data/mock/wellbeing";
import type { MoodOption, TopicOption, WellbeingItem, WellbeingQuery } from "@/services/types";
import { delay, MOCK_LATENCY } from "@/services/mock/helpers";

export interface WellbeingService {
  getMoods(signal?: AbortSignal): Promise<MoodOption[]>;
  getTopics(signal?: AbortSignal): Promise<TopicOption[]>;
  list(query?: WellbeingQuery, signal?: AbortSignal): Promise<WellbeingItem[]>;
  getBySlug(slug: string, signal?: AbortSignal): Promise<WellbeingItem | null>;
}

function matchesText(item: WellbeingItem, query: string): boolean {
  const haystack = [
    item.title,
    item.summary,
    item.topics.join(" "),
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

/** Mock Wellbeing service. Filtering lives here so a backend can replace it later. */
export const wellbeingService: WellbeingService = {
  async getMoods(signal) {
    await delay(80, signal);
    return MOOD_OPTIONS;
  },

  async getTopics(signal) {
    await delay(80, signal);
    return TOPIC_OPTIONS;
  },

  async list(query = {}, signal) {
    await delay(MOCK_LATENCY.list, signal);

    return WELLBEING_ITEMS.filter((item) => {
      if (query.mood && !item.moods.includes(query.mood)) return false;
      if (query.topic && !item.topics.includes(query.topic)) return false;
      if (query.query?.trim() && !matchesText(item, query.query.trim())) return false;
      return true;
    });
  },

  async getBySlug(slug, signal) {
    await delay(MOCK_LATENCY.detail, signal);
    return WELLBEING_ITEMS.find((item) => item.slug === slug) ?? null;
  },
};
