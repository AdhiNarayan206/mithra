"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { HelplineCard } from "@/components/safety/HelplineCard";
import { HELPLINES } from "@/lib/constants/site";

interface UrgentHelpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UrgentHelpDialog({ open, onOpenChange }: UrgentHelpDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl" closeLabel="Close urgent help">
        <p className="eyebrow flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          Urgent help
        </p>
        <DialogTitle className="mt-3 pr-10 font-sans text-headline-md text-on-surface">
          Help is available right now.
        </DialogTitle>
        <DialogDescription className="mt-3 max-w-md text-body-md text-muted">
          You don&apos;t have to explain everything perfectly. Call the number that fits what
          you need, or ask someone nearby to sit with you while you do.
        </DialogDescription>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:gap-4">
          <HelplineCard helpline={HELPLINES.teleManas} />
          <HelplineCard helpline={HELPLINES.emergency} />
        </div>

        <div className="mt-5 space-y-2 text-body-sm text-muted">
          <p>
            <strong className="font-semibold text-on-surface">If someone is in immediate danger</strong>{" "}
            call 112 or go to the nearest emergency department. Don&apos;t leave them alone if you
            can stay safely.
          </p>
          <p>
            Mithra is an AI demo. It can&apos;t call anyone, alert a counsellor, or keep you safe on
            its own.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
