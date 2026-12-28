"use client";

import { useState } from "react";
import { Hand, ShieldAlert, Timer, Waves, Wind, type LucideIcon } from "lucide-react";
import { BreathingExercise } from "@/components/relief/BreathingExercise";
import { DriftExercise } from "@/components/relief/DriftExercise";
import { FocusTimer, type FocusMinutes } from "@/components/relief/FocusTimer";
import { GroundingExercise } from "@/components/relief/GroundingExercise";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type ReliefToolId = "breathing" | "grounding" | "focus" | "drift";

const TOOLS: { id: ReliefToolId; label: string; icon: LucideIcon }[] = [
  { id: "breathing", label: "Breathing", icon: Wind },
  { id: "grounding", label: "Grounding", icon: Hand },
  { id: "focus", label: "Focus timer", icon: Timer },
  { id: "drift", label: "Let it drift", icon: Waves },
];

const TOOL_NOTES: Record<ReliefToolId, string> = {
  breathing: "A 4-4-6 rhythm for one to three minutes.",
  grounding: "Walk through your five senses, one step at a time.",
  focus: "A pressure-free 5, 10 or 15 minute block.",
  drift: "Set a worry on a paper boat and watch it go.",
};

interface ReliefWorkspaceProps {
  initialTool: ReliefToolId;
  initialMinutes: FocusMinutes;
}

export function ReliefWorkspace({ initialTool, initialMinutes }: ReliefWorkspaceProps) {
  const [tool, setTool] = useState<ReliefToolId>(initialTool);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="rounded-lg border border-secondary/12 bg-surface p-3 md:p-4">
        <Tabs value={tool} onValueChange={(value) => setTool(value as ReliefToolId)}>
          <TabsList
            aria-label="Stress Relief tools"
            className="grid w-full grid-cols-2 gap-2 overflow-visible pb-0 md:grid-cols-4"
          >
            {TOOLS.map((item) => {
              const Icon = item.icon;
              return (
                <TabsTrigger
                  key={item.id}
                  value={item.id}
                  className="min-h-[52px] justify-start rounded-md px-3.5 py-2.5 normal-case tracking-normal md:px-4"
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-label-sm tracking-[0.04em] uppercase">
                    {item.label}
                  </span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          <p className="mt-3 px-1 text-body-sm text-muted" aria-live="polite">
            {TOOL_NOTES[tool]}
          </p>

          <div className="mt-5 rounded-lg border border-secondary/12 bg-neutral p-5 md:p-7">
            <TabsContent value="breathing" className="mt-0">
              <BreathingExercise />
            </TabsContent>
            <TabsContent value="grounding" className="mt-0">
              <GroundingExercise />
            </TabsContent>
            <TabsContent value="focus" className="mt-0">
              <FocusTimer initialMinutes={initialMinutes} />
            </TabsContent>
            <TabsContent value="drift" className="mt-0">
              <DriftExercise />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      <div className="mt-5 flex flex-col gap-2 rounded-md border border-secondary/12 bg-surface px-4 py-3 text-body-sm text-muted sm:flex-row sm:items-start sm:gap-3">
        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-on-surface" aria-hidden="true" />
        <p>
          These are self-guided demo practices, not treatment or medical advice. You can stop at any
          point, skip a step, or do none of them today. If you feel unwell or unsafe, use{" "}
          <strong className="font-semibold text-on-surface">Urgent help</strong> above or call
          Tele-MANAS on{" "}
          <a href="tel:14416" className="text-link font-semibold text-on-surface">
            14416
          </a>
          .
        </p>
      </div>
    </div>
  );
}
