"use client";

import type { ReactNode, Ref } from "react";
import { CalendarClock, Check, ClipboardList, RotateCcw, X } from "lucide-react";
import { SampleBadge } from "@/components/safety/SampleBadge";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/ui/status-pill";
import type { AppointmentRequest } from "@/services/types";

interface RequestStatusPanelProps {
  request: AppointmentRequest | null;
  panelRef: Ref<HTMLElement>;
  onWithdraw: () => void;
}

const MODE_LABELS = { online: "Online", "in-person": "In person" } as const;

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6.25rem_minmax(0,1fr)] gap-3 border-t border-secondary/10 py-2 first:border-t-0 first:pt-0">
      <dt className="font-mono text-[0.6875rem] leading-5 tracking-[0.05em] text-muted uppercase">
        {label}
      </dt>
      <dd className="min-w-0 text-body-sm break-words text-on-surface">{children}</dd>
    </div>
  );
}

/** Status / confirmation card for the in-memory sample appointment request. */
export function RequestStatusPanel({ request, panelRef, onWithdraw }: RequestStatusPanelProps) {
  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      aria-label="Sample request status"
      className="rounded-lg border border-secondary/15 bg-surface p-5 focus:outline-none lg:sticky lg:top-24 md:p-6"
    >
      {request ? (
        <>
          <div className="flex items-start justify-between gap-3">
            <span
              className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-on-surface"
              aria-hidden="true"
            >
              <Check className="size-5" strokeWidth={2.5} />
            </span>
            <SampleBadge label="Sample confirmation" />
          </div>
          <p className="eyebrow mt-5">Request status</p>
          <h3 className="mt-2 font-sans text-headline-sm text-on-surface">
            Sample request received
          </h3>
          <p className="mt-2 text-body-sm text-muted">
            This exists only on this device for this session. No counsellor has been contacted and
            no appointment has been booked.
          </p>

          <div className="mt-4">
            <StatusPill tone="orange">Status · Sample received, not booked</StatusPill>
          </div>

          <div className="mt-4 rounded-md border border-secondary/12 bg-neutral px-4 py-2.5">
            <p className="font-mono text-[0.6875rem] leading-4 tracking-[0.05em] text-muted uppercase">
              Reference
            </p>
            <p className="mt-0.5 font-mono text-body-sm font-semibold tracking-[0.02em] break-all text-on-surface">
              {request.reference}
            </p>
          </div>

          <dl className="mt-4">
            <DetailRow label="Counsellor">{request.counsellor.name}</DetailRow>
            <DetailRow label="Sample time">
              {request.slot.dayLabel} · {request.slot.timeLabel}
            </DetailRow>
            <DetailRow label="Format">{MODE_LABELS[request.input.mode]}</DetailRow>
            <DetailRow label="Name">{request.input.preferredName}</DetailRow>
            <DetailRow label="Contact">{request.input.contact}</DetailRow>
            {request.input.note && <DetailRow label="Note">{request.input.note}</DetailRow>}
          </dl>

          <p className="mt-3 font-mono text-[0.6875rem] leading-4 tracking-[0.03em] text-muted">
            Prepared {request.submittedAtLabel} · Sample data
          </p>

          <div className="mt-4 rounded-md border border-secondary/12 bg-neutral px-4 py-3">
            <p className="text-body-sm text-on-surface">
              <span className="font-semibold">In a real service,</span> a counsellor or coordinator
              would review your request and confirm the time with you. Nothing has been sent from
              this demo.
            </p>
            <p className="mt-2 text-body-sm text-muted">
              Need to speak to someone now? Call Tele-MANAS on{" "}
              <a href="tel:14416" className="text-link font-semibold text-on-surface">
                14416
              </a>{" "}
              or use Urgent help.
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <Button
              variant="secondary"
              fullWidth
              onClick={onWithdraw}
              leftIcon={<X className="size-4" aria-hidden="true" />}
              className="min-h-12 px-5 py-3 text-label-sm"
            >
              Withdraw sample request
            </Button>
            <p className="text-center text-body-sm text-muted">
              Clearing this removes it from the page. Reloading also clears it.
            </p>
          </div>
        </>
      ) : (
        <>
          <span
            className="grid size-11 shrink-0 place-items-center rounded-full border border-secondary/15 bg-neutral text-on-surface"
            aria-hidden="true"
          >
            <ClipboardList className="size-5" />
          </span>
          <p className="eyebrow mt-5">Request status</p>
          <h3 className="mt-2 font-sans text-headline-sm text-on-surface">No request yet</h3>
          <p className="mt-2 text-body-sm text-muted">
            When you send the sample form, a confirmation will appear here so you can see how a
            request would be tracked. It stays in memory only.
          </p>

          <ol className="mt-5 space-y-3">
            {[
              "Choose a sample counsellor and a sample time.",
              "Fill in the short form beside this panel.",
              "See a sample confirmation here — not a real booking.",
            ].map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-body-sm text-muted">
                <span
                  className="grid size-6 shrink-0 place-items-center rounded-full border border-secondary/20 bg-neutral font-mono text-[0.6875rem] font-semibold text-on-surface"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex items-start gap-2.5 rounded-md border border-secondary/12 bg-neutral px-4 py-3 text-body-sm text-muted">
            <CalendarClock className="mt-0.5 size-4 shrink-0 text-on-surface" aria-hidden="true" />
            <p>
              Reloading the page clears everything. There is no account, history or saved request
              to manage.
            </p>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-md border border-dashed border-secondary/25 px-4 py-3 text-body-sm text-muted">
            <RotateCcw className="mt-0.5 size-4 shrink-0 text-on-surface" aria-hidden="true" />
            <p>
              In a real service, this status would update as a counsellor reviews your request.
              Here it is a demonstration only.
            </p>
          </div>
        </>
      )}
    </aside>
  );
}
