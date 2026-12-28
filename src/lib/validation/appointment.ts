import { z } from "zod";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Client-side validation for the Support Connect sample appointment request.
 * This validates the demo form only; a real backend must re-validate and handle
 * consent, privacy and clinical-safety requirements itself.
 */
export const appointmentSchema = z.object({
  counsellorId: z.string().trim().min(1, "Choose a sample counsellor."),
  preferredName: z
    .string()
    .trim()
    .min(1, "Add a name or nickname to put on the sample request.")
    .max(60, "Keep this under 60 characters."),
  contact: z
    .string()
    .trim()
    .min(5, "Add an email address or phone number for the sample request.")
    .max(120, "Keep this under 120 characters.")
    .refine(
      (value) => EMAIL_PATTERN.test(value) || value.replace(/\D/g, "").length >= 7,
      "Enter an email address or a phone number with at least 7 digits.",
    ),
  mode: z.enum(["online", "in-person"]),
  slotId: z.string().trim().min(1, "Choose a sample time."),
  note: z.string().trim().max(500, "Keep this under 500 characters.").optional(),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export const APPOINTMENT_FORM_DEFAULTS: AppointmentFormValues = {
  counsellorId: "",
  preferredName: "",
  contact: "",
  mode: "online",
  slotId: "",
  note: "",
};
