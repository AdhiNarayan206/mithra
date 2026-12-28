import { HeartHandshake, Phone, Siren } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { HELPLINES } from "@/lib/constants/site";
import { cn } from "@/lib/utils";

type HelplineInfo = (typeof HELPLINES)[keyof typeof HELPLINES];

interface HelplineCardProps {
  helpline: HelplineInfo;
  /** Use inside a dark panel (for example the crisis support panel). */
  onDark?: boolean;
  className?: string;
}

/** Real helpline card. Tele-MANAS 14416 and emergency 112 are never sample data. */
export function HelplineCard({ helpline, onDark = false, className }: HelplineCardProps) {
  const Icon = helpline.id === "tele-manas" ? HeartHandshake : Siren;
  const isEmergency = helpline.id === "emergency";

  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-md border p-4 text-on-surface md:p-5",
        onDark ? "border-transparent bg-neutral" : "border-secondary/15 bg-surface",
        className,
      )}
    >
      <div className="flex items-center gap-2.5">
        <span
          className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-neutral"
          aria-hidden="true"
        >
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="font-sans text-label-sm tracking-[0.06em] uppercase">{helpline.name}</p>
          <p className="text-body-sm text-muted">{helpline.availability}</p>
        </div>
      </div>

      <p className="mt-4 font-sans text-[2.5rem] leading-none font-medium tracking-[-0.02em] text-on-surface">
        {helpline.number}
      </p>
      <p className="mt-3 flex-1 text-body-sm text-muted">{helpline.description}</p>

      <ButtonLink
        href={helpline.tel}
        variant={isEmergency ? "secondary" : "primary"}
        fullWidth
        leftIcon={<Phone className="size-4" aria-hidden="true" />}
        className={cn(
          "mt-5 min-h-12 px-5 py-3 text-label-sm",
          !isEmergency && "bg-primary text-on-surface hover:bg-tertiary",
        )}
      >
        Call {helpline.number}
      </ButtonLink>
    </div>
  );
}
