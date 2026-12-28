/**
 * DEMO PLACEHOLDER — NOT A SAFETY SYSTEM.
 *
 * Keyword matching exists only so this frontend prototype can demonstrate the calm
 * crisis-support panel in the mock chat. It is not reliable detection:
 *   - it will miss indirect, metaphorical, coded or non-English messages;
 *   - it can flag quoted or academic uses of these words;
 *   - it cannot assess intent, risk or immediacy.
 *
 * Before any real use, the RAG backend must replace this with a validated safety
 * classifier / policy layer and a human escalation process. The UI only relies on
 * the `crisis` stream event, not on how that event was produced.
 */
export const CRISIS_PATTERNS: readonly RegExp[] = [
  /\b(?:kill|killing)\s+myself\b/i,
  /\b(?:end|ending)\s+(?:my\s+life|it\s+all)\b/i,
  /\b(?:want|wanna|going|gonna)\s+to\s+die\b/i,
  /\b(?:don'?t|do\s+not|dont|doesn'?t)\s+(?:want|wanna)\s+to\s+(?:live|be\s+here|exist|wake\s+up)\b/i,
  /\b(?:better\s+off\s+dead|no\s+reason\s+to\s+live|can'?t\s+go\s+on\s+living)\b/i,
  /\b(?:suicid(?:e|al)|self[-\s]?harm(?:ing)?)\b/i,
  /\b(?:hurt|harm|cut|cutting|burn|burning|punish)\s+(?:myself|my\s+self)\b/i,
  /\b(?:take|taking)\s+my\s+(?:own\s+)?life\b/i,
  /\boverdose\b/i,
];

/** Returns true if the demo keyword list matches. See warning above. */
export function detectCrisisLanguage(text: string): boolean {
  const normalized = text.normalize("NFKC").replace(/\s+/g, " ").trim();
  return CRISIS_PATTERNS.some((pattern) => pattern.test(normalized));
}
