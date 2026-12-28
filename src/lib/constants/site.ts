export const SITE = {
  name: "Mithra",
  title: "Mithra — a calm AI companion for college life",
  description:
    "Mithra is an AI companion for college students: talk things through, find curated wellbeing practices, search sample campus resources and request counselling support.",
  url: "http://localhost:3000",
} as const;

/**
 * Real public helpline numbers (not sample data).
 * Tele-MANAS is India's national mental health helpline; 112 is the emergency number.
 */
export const HELPLINES = {
  teleManas: {
    id: "tele-manas",
    name: "Tele-MANAS",
    number: "14416",
    tel: "tel:14416",
    description: "India's national mental health helpline. Free, confidential and available 24/7.",
    availability: "24/7 · India",
    isReal: true,
  },
  emergency: {
    id: "emergency",
    name: "Emergency services",
    number: "112",
    tel: "tel:112",
    description: "If you or someone else is in immediate danger, call 112 or go to the nearest emergency department.",
    availability: "24/7 · Immediate danger",
    isReal: true,
  },
} as const;

export const AI_DISCLAIMER =
  "Mithra is an AI companion. It does not diagnose, does not provide medical or crisis care, and does not replace a qualified professional.";

export const SHORT_AI_NOTE = "Mithra is an AI companion — not a therapist or an emergency service.";
