"use client";

import type { FormEventHandler } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { CalendarClock, Send, Video, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea, describedBy } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { APPOINTMENT_FORM_DEFAULTS, type AppointmentFormValues } from "@/lib/validation/appointment";
import type { AppointmentMode, AppointmentSlot, Counsellor } from "@/services/types";

interface AppointmentFormProps {
  form: UseFormReturn<AppointmentFormValues>;
  counsellors: Counsellor[];
  slots: AppointmentSlot[];
  selectedCounsellor: Counsellor | undefined;
  hasExistingRequest: boolean;
  submitError: string | null;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

const MODE_OPTIONS: { value: AppointmentMode; label: string; icon: typeof Video }[] = [
  { value: "online", label: "Online", icon: Video },
  { value: "in-person", label: "In person", icon: Users },
];

export function AppointmentForm({
  form,
  counsellors,
  slots,
  selectedCounsellor,
  hasExistingRequest,
  submitError,
  onSubmit,
}: AppointmentFormProps) {
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;
  const mode = useWatch({ control: form.control, name: "mode" }) ?? APPOINTMENT_FORM_DEFAULTS.mode;
  const note = useWatch({ control: form.control, name: "note" }) ?? "";
  const allowedModes = selectedCounsellor?.formats ?? ["online", "in-person"];

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="request-form-title"
      className="rounded-lg border border-secondary/15 bg-surface p-5 md:p-6"
    >
      <p className="eyebrow">Step 2 · Your details</p>
      <h3 id="request-form-title" className="mt-2 font-sans text-headline-sm text-on-surface">
        Request a sample appointment
      </h3>
      <p className="mt-2 max-w-xl text-body-sm text-muted">
        This shows how a request would work. Nothing you type is sent, stored or seen by anyone —
        the confirmation only appears on this device until you reload.
      </p>

      <fieldset disabled={isSubmitting} className="mt-6 min-w-0 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="counsellorId"
            label="Counsellor"
            error={errors.counsellorId?.message}
            hint="All profiles are sample data."
          >
            <Select
              id="counsellorId"
              invalid={Boolean(errors.counsellorId)}
              aria-describedby={describedBy("counsellorId", {
                hint: "All profiles are sample data.",
                error: errors.counsellorId?.message,
              })}
              {...register("counsellorId")}
            >
              <option value="">Choose a sample counsellor</option>
              {counsellors.map((counsellor) => (
                <option key={counsellor.id} value={counsellor.id}>
                  {counsellor.name} — {counsellor.focusAreas[0]}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            id="slotId"
            label="Sample time"
            error={errors.slotId?.message}
            hint="Placeholder times, not a real timetable."
          >
            <Select
              id="slotId"
              invalid={Boolean(errors.slotId)}
              aria-describedby={describedBy("slotId", {
                hint: "Placeholder times, not a real timetable.",
                error: errors.slotId?.message,
              })}
              {...register("slotId")}
            >
              <option value="">Choose a sample time</option>
              {slots.map((slot) => (
                <option key={slot.id} value={slot.id}>
                  {slot.dayLabel} · {slot.timeLabel} (sample)
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="preferredName"
            label="What should we call you?"
            error={errors.preferredName?.message}
            hint="A first name or nickname is plenty."
          >
            <Input
              id="preferredName"
              type="text"
              autoComplete="nickname"
              placeholder="e.g. Ananya, or just A"
              maxLength={60}
              invalid={Boolean(errors.preferredName)}
              aria-describedby={describedBy("preferredName", {
                hint: "A first name or nickname is plenty.",
                error: errors.preferredName?.message,
              })}
              {...register("preferredName")}
            />
          </Field>

          <Field
            id="contact"
            label="Email or phone"
            error={errors.contact?.message}
            hint="For the demo only — nothing is sent or saved."
          >
            <Input
              id="contact"
              type="text"
              autoComplete="email"
              placeholder="you@example.com or a phone number"
              maxLength={120}
              invalid={Boolean(errors.contact)}
              aria-describedby={describedBy("contact", {
                hint: "For the demo only — nothing is sent or saved.",
                error: errors.contact?.message,
              })}
              {...register("contact")}
            />
          </Field>
        </div>

        <fieldset
          aria-describedby={describedBy("mode", {
            hint: selectedCounsellor
              ? `${selectedCounsellor.name} offers ${selectedCounsellor.formats
                  .map((item) => (item === "online" ? "online" : "in-person"))
                  .join(" and ")} sessions in this sample.`
              : "Pick whichever feels easier. Some sample counsellors offer only one format.",
            error: errors.mode?.message,
          })}
        >
          <legend className="font-sans text-label-sm tracking-[0.06em] text-on-surface uppercase">
            Format
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {MODE_OPTIONS.map((option) => {
              const Icon = option.icon;
              const disabled = !allowedModes.includes(option.value);
              const checked = mode === option.value;
              return (
                <label
                  key={option.value}
                  className={cn("relative block", disabled && "cursor-not-allowed")}
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="peer sr-only"
                    disabled={disabled}
                    {...register("mode")}
                  />
                  <span
                    className={cn(
                      "flex min-h-12 items-center justify-center gap-2 rounded-sm border px-4 py-3 font-sans text-label-sm tracking-[0.04em] uppercase transition-[background-color,border-color,color] duration-200",
                      "peer-checked:border-secondary peer-checked:bg-secondary peer-checked:text-neutral",
                      "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-on-surface",
                      "peer-enabled:hover:border-secondary/45 peer-enabled:hover:bg-neutral peer-checked:peer-enabled:hover:bg-secondary",
                      "peer-disabled:cursor-not-allowed peer-disabled:opacity-40",
                      !checked && "border-secondary/20 bg-neutral text-on-surface",
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {option.label}
                  </span>
                </label>
              );
            })}
          </div>
          <p id="mode-hint" className="mt-2 text-body-sm text-muted">
            {selectedCounsellor
              ? `${selectedCounsellor.name} offers ${selectedCounsellor.formats
                  .map((item) => (item === "online" ? "online" : "in-person"))
                  .join(" and ")} sessions in this sample.`
              : "Pick whichever feels easier. Some sample counsellors offer only one format."}
          </p>
          {errors.mode?.message && (
            <p
              id="mode-error"
              role="alert"
              className="mt-2 flex items-start gap-1.5 text-body-sm text-error-text"
            >
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-error" aria-hidden="true" />
              {errors.mode.message}
            </p>
          )}
        </fieldset>

        <Field
          id="note"
          label="Anything you'd like them to know?"
          optional
          error={errors.note?.message}
          hint="Only if you want to. In a real service, this would be shared with the counsellor you chose."
        >
          <Textarea
            id="note"
            rows={3}
            maxLength={500}
            placeholder="e.g. I've been finding it hard to start assignments and it's making sleep worse."
            invalid={Boolean(errors.note)}
            aria-describedby={describedBy("note", {
              hint: "Only if you want to. In a real service, this would be shared with the counsellor you chose.",
              error: errors.note?.message,
            })}
            {...register("note")}
          />
        </Field>
        <p className="-mt-2 text-right font-sans text-[0.6875rem] leading-4 tracking-[0.04em] text-muted tabular-nums">
          {note.length}/500
        </p>
      </fieldset>

      {submitError && (
        <div
          role="alert"
          className="mt-5 rounded-md border border-error/30 bg-neutral px-4 py-3 text-body-sm"
        >
          <p className="font-sans text-label-sm tracking-[0.06em] text-error-text uppercase">
            The sample request didn&apos;t go through
          </p>
          <p className="mt-1.5 text-on-surface">{submitError}</p>
          <p className="mt-1 text-muted">Nothing was sent or saved. You can try again.</p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 border-t border-secondary/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          loading={isSubmitting}
          loadingText="Preparing sample request…"
          leftIcon={<Send className="size-4" aria-hidden="true" />}
          className="min-h-[56px] w-full px-6 py-4 text-label-sm sm:w-auto"
        >
          Send sample request
        </Button>
        <p className="flex items-start gap-2 text-body-sm text-muted sm:max-w-[17rem]">
          <CalendarClock className="mt-0.5 size-4 shrink-0 text-on-surface" aria-hidden="true" />
          <span>
            {hasExistingRequest
              ? "Sending again replaces the sample request shown beside this form."
              : "No booking is made. You'll only see a sample confirmation here."}
          </span>
        </p>
      </div>
    </form>
  );
}
