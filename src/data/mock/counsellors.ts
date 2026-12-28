import type { AppointmentSlot, Counsellor } from "@/services/types";

/**
 * SAMPLE COUNSELLOR DATA — entirely invented for this demo.
 * Names, roles, languages, availability and approaches below do not describe real people.
 * They are not bookable and are labelled as sample in every UI surface.
 */
export const COUNSELLORS: Counsellor[] = [
  {
    id: "sample-counsellor-meera",
    name: "Dr. Meera Iyer",
    role: "Student counsellor · Sample profile",
    focusAreas: ["Exam stress", "Anxiety", "Perfectionism"],
    languages: ["English", "Hindi", "Tamil"],
    formats: ["online", "in-person"],
    nextAvailableLabel: "Sample slot: Tuesday morning",
    bio: "A sample profile for a counsellor who works with students who feel stuck between high expectations and exhaustion.",
    approach: "Structured, practical conversations with room to slow down and check what is actually urgent.",
    isSample: true,
  },
  {
    id: "sample-counsellor-rahul",
    name: "Rahul Sen",
    role: "Counselling psychologist · Sample profile",
    focusAreas: ["Relationships", "Family pressure", "Loneliness"],
    languages: ["English", "Bengali", "Hindi"],
    formats: ["online"],
    nextAvailableLabel: "Sample slot: Wednesday afternoon",
    bio: "A sample profile for a counsellor who helps students untangle expectations from family, friends and roommates.",
    approach: "Warm and curious, with a focus on communication, boundaries and the stories we tell ourselves.",
    isSample: true,
  },
  {
    id: "sample-counsellor-aisha",
    name: "Aisha Khan",
    role: "Wellbeing practitioner · Sample profile",
    focusAreas: ["Sleep", "Daily routines", "Low mood"],
    languages: ["English", "Urdu", "Hindi"],
    formats: ["online", "in-person"],
    nextAvailableLabel: "Sample slot: Thursday morning",
    bio: "A sample profile for a practitioner who supports students with sleep, energy and getting through heavy weeks.",
    approach: "Gentle and collaborative, starting with small changes that fit a real student timetable.",
    isSample: true,
  },
  {
    id: "sample-counsellor-arjun",
    name: "Arjun Nair",
    role: "Career & student counsellor · Sample profile",
    focusAreas: ["Placement stress", "Procrastination", "Imposter feelings"],
    languages: ["English", "Malayalam", "Hindi"],
    formats: ["in-person", "online"],
    nextAvailableLabel: "Sample slot: Friday afternoon",
    bio: "A sample profile for a counsellor who works with students navigating placements, comparisons and self-doubt.",
    approach: "Down-to-earth and goal-aware, separating a setback from a verdict on your ability.",
    isSample: true,
  },
];

/** SAMPLE SLOTS — placeholders, not a real timetable. */
export const APPOINTMENT_SLOTS: AppointmentSlot[] = [
  { id: "sample-tue-1030", dayLabel: "Tuesday", timeLabel: "10:30 AM", isSample: true },
  { id: "sample-tue-1500", dayLabel: "Tuesday", timeLabel: "3:00 PM", isSample: true },
  { id: "sample-wed-1200", dayLabel: "Wednesday", timeLabel: "12:00 PM", isSample: true },
  { id: "sample-thu-1100", dayLabel: "Thursday", timeLabel: "11:00 AM", isSample: true },
  { id: "sample-thu-1630", dayLabel: "Thursday", timeLabel: "4:30 PM", isSample: true },
  { id: "sample-fri-1400", dayLabel: "Friday", timeLabel: "2:00 PM", isSample: true },
];
