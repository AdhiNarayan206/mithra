import type { ReactNode } from "react";
import { MithraCompanion } from "@/components/companion/MithraCompanion";
import type { CompanionState } from "@/services/types";

interface ReliefCompanionPanelProps {
  state?: CompanionState;
  children?: ReactNode;
  breathScale?: number;
  breathDurationMs?: number;
  className?: string;
}

/** Dark companion panel shared by the Stress Relief tools. */
export function ReliefCompanionPanel({
  state = "calm",
  children,
  breathScale,
  breathDurationMs,
  className,
}: ReliefCompanionPanelProps) {
  return (
    <aside
      className={
        className ??
        "dark-surface flex flex-col items-center justify-center rounded-lg bg-secondary p-5 text-center text-neutral md:p-6"
      }
    >
      <div className="relative grid place-items-center py-2">
        <span
          className="breathe-ring absolute size-[78%] rounded-full border border-dashed border-neutral/15"
          aria-hidden="true"
        />
        <MithraCompanion
          state={state}
          size="lg"
          tone="light"
          breathScale={breathScale}
          breathDurationMs={breathDurationMs}
        />
      </div>
      {children && <div className="mt-3 w-full max-w-xs">{children}</div>}
    </aside>
  );
}
