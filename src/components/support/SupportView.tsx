"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { useReducedMotion } from "motion/react";
import {
  CalendarClock,
  CalendarPlus,
  Check,
  CircleHelp,
  Info,
  Languages,
  Monitor,
  UserRound,
} from "lucide-react";
import { PageIntro } from "@/components/layout/PageIntro";
import { SampleBadge } from "@/components/safety/SampleBadge";
import { AppointmentForm } from "@/components/support/AppointmentForm";
import { RequestStatusPanel } from "@/components/support/RequestStatusPanel";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { useAsyncData } from "@/lib/hooks/useAsyncData";
import { isAbortError, toError } from "@/lib/utils";
import {
  APPOINTMENT_FORM_DEFAULTS,
  appointmentSchema,
  type AppointmentFormValues,
} from "@/lib/validation/appointment";
import { useAppointment } from "@/providers/AppointmentProvider";
import { supportService } from "@/services";
import type { Counsellor } from "@/services/types";

const FORMAT_LABELS = { online: "Online", "in-person": "In person" } as const;

function initialsOf(name: string): string {
  return name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function CounsellorCard({
  counsellor,
  selected,
  onChoose,
}: {
  counsellor: Counsellor;
  selected: boolean;
  onChoose: (counsellor: Counsellor) => void;
}) {
  return (
    <article
      aria-labelledby={`counsellor-${counsellor.id}`}
      className={
        selected
          ? "flex h-full flex-col rounded-lg border-2 border-secondary bg-surface p-5 transition-colors duration-200 md:p-6"
          : "flex h-full flex-col rounded-lg border border-secondary/15 bg-neutral p-5 transition-colors duration-200 hover:border-secondary/35 md:p-6"
      }
    >
      <div className="flex items-start gap-3.5">
        <span
          className="grid size-12 shrink-0 place-items-center rounded-full bg-secondary font-sans text-[1.0625rem] leading-none font-medium text-neutral"
          aria-hidden="true"
        >
          {initialsOf(counsellor.name)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
            <h3
              id={`counsellor-${counsellor.id}`}
              className="font-sans text-[1.375rem] leading-tight font-medium text-on-surface"
            >
              {counsellor.name}
            </h3>
            <SampleBadge />
          </div>
          <p className="mt-1 text-body-sm text-muted">{counsellor.role}</p>
        </div>
      </div>

      <p className="mt-4 text-body-sm text-muted">{counsellor.bio}</p>

      <div className="mt-4">
        <p className="eyebrow">Focus areas</p>
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={`${counsellor.name}'s sample focus areas`}>
          {counsellor.focusAreas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-secondary/15 bg-surface px-2.5 py-1 font-mono text-label-sm text-on-surface"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 rounded-md border border-secondary/10 bg-surface px-3.5 py-3">
        <p className="flex items-center gap-1.5 font-mono text-[0.6875rem] leading-4 tracking-[0.05em] text-muted uppercase">
          <CircleHelp className="size-3.5" aria-hidden="true" />
          How they work
        </p>
        <p className="mt-1 text-body-sm text-muted">{counsellor.approach}</p>
      </div>

      <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-body-sm">
        <dt className="flex items-center gap-1.5 font-mono text-[0.6875rem] leading-5 tracking-[0.05em] text-muted uppercase">
          <Languages className="size-3.5" aria-hidden="true" />
          Languages
        </dt>
        <dd className="text-on-surface">{counsellor.languages.join(", ")}</dd>
        <dt className="flex items-center gap-1.5 font-mono text-[0.6875rem] leading-5 tracking-[0.05em] text-muted uppercase">
          <Monitor className="size-3.5" aria-hidden="true" />
          Formats
        </dt>
        <dd className="text-on-surface">
          {counsellor.formats.map((format) => FORMAT_LABELS[format]).join(" · ")}
        </dd>
      </dl>

      <p className="mt-4 flex items-center gap-2 rounded-md border border-secondary/10 bg-surface px-3 py-2 font-mono text-label-sm text-on-surface">
        <CalendarClock className="size-4 shrink-0 text-muted" aria-hidden="true" />
        {counsellor.nextAvailableLabel}
      </p>

      <div className="mt-auto pt-5">
        <Button
          variant={selected ? "primary" : "secondary"}
          fullWidth
          aria-pressed={selected}
          onClick={() => onChoose(counsellor)}
          leftIcon={
            selected ? (
              <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <CalendarPlus className="size-4" aria-hidden="true" />
            )
          }
          className="min-h-12 px-5 py-3 text-label-sm"
        >
          {selected ? "Selected for your request" : "Choose this counsellor"}
        </Button>
      </div>
    </article>
  );
}

function SupportSkeleton() {
  return (
    <div role="status" aria-label="Loading Support Connect" className="space-y-10">
      <div className="rounded-lg border border-secondary/12 bg-surface p-5">
        <Skeleton className="h-5 w-64" />
        <Skeleton className="mt-2 h-4 w-full max-w-2xl" />
        <Skeleton className="mt-1.5 h-4 w-10/12 max-w-xl" />
      </div>

      <div>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-3 h-9 w-72 max-w-full" />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-lg border border-secondary/10 bg-neutral p-6">
              <div className="flex items-center gap-3">
                <Skeleton className="size-12 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="mt-2 h-4 w-52" />
                </div>
              </div>
              <Skeleton className="mt-5 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-10/12" />
              <div className="mt-4 flex gap-2">
                <Skeleton className="h-7 w-20 rounded-full" />
                <Skeleton className="h-7 w-24 rounded-full" />
                <Skeleton className="h-7 w-20 rounded-full" />
              </div>
              <Skeleton className="mt-6 h-12 w-full rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SupportView() {
  const { request, submitRequest, clearRequest } = useAppointment();
  const reduceMotion = useReducedMotion();
  const statusRef = useRef<HTMLElement>(null);
  const requestSectionRef = useRef<HTMLElement>(null);

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [selectionMessage, setSelectionMessage] = useState("");

  const dataRequest = useAsyncData(
    useCallback(async (signal: AbortSignal) => {
      const [counsellors, slots] = await Promise.all([
        supportService.listCounsellors(signal),
        supportService.listSlots(signal),
      ]);
      return { counsellors, slots };
    }, []),
  );

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: APPOINTMENT_FORM_DEFAULTS,
    mode: "onTouched",
  });

  const watchedCounsellorId = useWatch({ control: form.control, name: "counsellorId" });
  const data = dataRequest.data;
  const selectedCounsellor = data?.counsellors.find((item) => item.id === watchedCounsellorId);

  function chooseCounsellor(counsellor: Counsellor) {
    form.setValue("counsellorId", counsellor.id, { shouldValidate: true, shouldDirty: true });
    const currentMode = form.getValues("mode");
    if (!counsellor.formats.includes(currentMode)) {
      form.setValue("mode", counsellor.formats[0] ?? "online", {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
    setSelectionMessage(`${counsellor.name} selected for your sample request.`);
    requestAnimationFrame(() => {
      requestSectionRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      document.getElementById("counsellorId")?.focus({ preventScroll: true });
    });
  }

  async function submitValidValues(values: AppointmentFormValues) {
    setSubmitError(null);

    try {
      await submitRequest({
        counsellorId: values.counsellorId,
        preferredName: values.preferredName.trim(),
        contact: values.contact.trim(),
        mode: values.mode,
        slotId: values.slotId,
        note: values.note?.trim() ? values.note.trim() : undefined,
      });

      form.reset(APPOINTMENT_FORM_DEFAULTS);
      setSelectionMessage("");
      setAnnouncement(
        "Sample request received. It is shown below the form on this device only, and nothing was sent.",
      );
      requestAnimationFrame(() => {
        statusRef.current?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "nearest",
        });
        statusRef.current?.focus({ preventScroll: true });
      });
    } catch (error: unknown) {
      if (isAbortError(error)) return;
      setSubmitError(
        toError(error).message || "The sample request couldn't be prepared. Please try again.",
      );
    }
  }

  // Create the RHF submit handler inside the event so React Compiler doesn't treat
  // the ref-reading callback as work happening during render.
  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    void form.handleSubmit(submitValidValues)(event);
  }

  const handleWithdraw = useCallback(() => {
    clearRequest();
    setSubmitError(null);
    setSelectionMessage("");
    setAnnouncement("Sample request withdrawn and removed from this device.");
    requestAnimationFrame(() => {
      statusRef.current?.focus({ preventScroll: true });
    });
  }, [clearRequest]);

  const hasData = dataRequest.status === "success" && data;
  const isEmpty = hasData && (data.counsellors.length === 0 || data.slots.length === 0);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageIntro
        eyebrow="Support Connect"
        title="Talking to a person can help."
        description="Asking for support doesn't have to be a big production. Meet the sample counsellors, try the appointment request form, and see how a confirmation and status would work. Nothing here is real or sent anywhere."
      />

      <p className="sr-only" role="status" aria-live="polite">
        {announcement || selectionMessage}
      </p>

      {/* Sample data notice */}
      <div
        role="note"
        className="mt-7 flex items-start gap-3.5 rounded-lg border-2 border-primary bg-surface p-4 md:p-5"
      >
        <span
          className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
          aria-hidden="true"
        >
          <Info className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="font-sans text-[1.125rem] leading-snug font-medium text-on-surface">
            Sample data only — no real counsellors, appointments or college contacts
          </h2>
          <p className="mt-1.5 max-w-3xl text-body-sm text-muted">
            Every profile, time slot, email, phone number and reference on this page is invented for
            the demo. Sending the form does not book, send or save anything. If you need real
            support, use the Urgent help button or call Tele-MANAS on{" "}
            <a href="tel:14416" className="text-link font-semibold text-on-surface">
              14416
            </a>
            . In immediate danger, call{" "}
            <a href="tel:112" className="text-link font-semibold text-on-surface">
              112
            </a>
            .
          </p>
        </div>
      </div>

      {dataRequest.status === "loading" && (
        <div className="mt-10">
          <SupportSkeleton />
        </div>
      )}

      {dataRequest.status === "error" && (
        <div className="mt-10">
          <ErrorState
            title="The sample counsellors didn't load."
            description="It's not something you did. The demo service may have hiccuped — try again, or use Urgent help if you need someone now."
            onRetry={dataRequest.reload}
          />
        </div>
      )}

      {hasData && isEmpty && (
        <div className="mt-10">
          <EmptyState
            icon={UserRound}
            title="No sample counsellors or times are available."
            description="This is placeholder data, so there's nothing to show right now. You can reload it, or use Urgent help if you need to speak with someone."
            action={
              <Button
                variant="secondary"
                onClick={dataRequest.reload}
                className="min-h-11 px-5 py-2.5 text-label-sm"
              >
                Reload sample data
              </Button>
            }
          />
        </div>
      )}

      {hasData && !isEmpty && (
        <>
          {/* Step 1: counsellors */}
          <section aria-labelledby="counsellors-title" className="mt-10">
            <SectionHeading
              id="counsellors-title"
              eyebrow="Step 1 · Sample counsellors"
              title="Choose who you'd like to talk to"
              description="Four invented counsellor profiles. Read their focus areas and how they work, then choose the one that feels like a fit — or skip straight to the form below."
            />
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {data.counsellors.map((counsellor) => (
                <li key={counsellor.id} className="h-full">
                  <CounsellorCard
                    counsellor={counsellor}
                    selected={watchedCounsellorId === counsellor.id}
                    onChoose={chooseCounsellor}
                  />
                </li>
              ))}
            </ul>
          </section>

          {/* Step 2: form + status */}
          <section
            ref={requestSectionRef}
            aria-labelledby="request-title"
            className="mt-12 scroll-mt-24"
          >
            <SectionHeading
              id="request-title"
              eyebrow="Step 2 · Sample request"
              title="See how a request would work"
              description="Fill in the form and a sample confirmation will appear beside it. This is a walkthrough, not a booking — nothing leaves your browser."
            />
            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start">
              <AppointmentForm
                form={form}
                counsellors={data.counsellors}
                slots={data.slots}
                selectedCounsellor={selectedCounsellor}
                hasExistingRequest={request !== null}
                submitError={submitError}
                onSubmit={handleFormSubmit}
              />
              <RequestStatusPanel
                request={request}
                panelRef={statusRef}
                onWithdraw={handleWithdraw}
              />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
