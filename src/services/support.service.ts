import { APPOINTMENT_SLOTS, COUNSELLORS } from "@/data/mock/counsellors";
import type {
  AppointmentRequest,
  AppointmentRequestInput,
  AppointmentSlot,
  Counsellor,
} from "@/services/types";
import { assertNotAborted, delay, MOCK_LATENCY } from "@/services/mock/helpers";

export interface SupportService {
  listCounsellors(signal?: AbortSignal): Promise<Counsellor[]>;
  listSlots(signal?: AbortSignal): Promise<AppointmentSlot[]>;
  requestAppointment(
    input: AppointmentRequestInput,
    signal?: AbortSignal,
  ): Promise<AppointmentRequest>;
}

function sampleReference(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `MIT-SAMPLE-${suffix}`;
}

/**
 * Mock Support Connect service. ALL data is sample data.
 * `requestAppointment` does NOT send anything anywhere; it resolves with a local sample request.
 * Backend handoff: replace this object with an adapter that POSTs to your appointments endpoint.
 */
export const supportService: SupportService = {
  async listCounsellors(signal) {
    await delay(MOCK_LATENCY.list, signal);
    return COUNSELLORS;
  },

  async listSlots(signal) {
    await delay(MOCK_LATENCY.list, signal);
    return APPOINTMENT_SLOTS;
  },

  async requestAppointment(input, signal) {
    await delay(MOCK_LATENCY.submit, signal);
    assertNotAborted(signal);

    const counsellor = COUNSELLORS.find((item) => item.id === input.counsellorId);
    const slot = APPOINTMENT_SLOTS.find((item) => item.id === input.slotId);

    if (!counsellor) throw new Error("That sample counsellor could not be found.");
    if (!slot) throw new Error("That sample time slot is no longer available.");

    return {
      reference: sampleReference(),
      status: "sample_received",
      counsellor,
      slot,
      input,
      submittedAtLabel: new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date()),
      isSample: true,
    };
  },
};
