import { QUICK_ACTIONS, suggestionsForMood } from "@/data/mock/home";
import type { MoodId, QuickAction, Suggestion } from "@/services/types";
import { delay, MOCK_LATENCY } from "@/services/mock/helpers";

export interface HomeService {
  getQuickActions(signal?: AbortSignal): Promise<QuickAction[]>;
  getSuggestions(mood: MoodId | null, signal?: AbortSignal): Promise<Suggestion[]>;
}

/**
 * Mock Home service. Swap this implementation for an API-backed one later.
 * Suggestions are UX content, not a clinical recommendation engine.
 */
export const homeService: HomeService = {
  async getQuickActions(signal) {
    await delay(MOCK_LATENCY.list, signal);
    return QUICK_ACTIONS;
  },

  async getSuggestions(mood, signal) {
    await delay(MOCK_LATENCY.list, signal);
    return suggestionsForMood(mood);
  },
};
