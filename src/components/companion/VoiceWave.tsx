import { cn } from "@/lib/utils";

interface VoiceWaveProps {
  /** When true the bars dance; otherwise they rest as a quiet waveform mark. */
  active?: boolean;
  bars?: number;
  className?: string;
  label?: string;
}

const BAR_HEIGHTS = [55, 100, 45, 80, 60, 95, 50];

/** Tiny "voice" waveform shown while Mithra is speaking. Decorative by default. */
export function VoiceWave({ active = false, bars = 5, className, label }: VoiceWaveProps) {
  return (
    <span
      className={cn("mwave", className)}
      data-active={active}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    >
      {Array.from({ length: bars }).map((_, index) => (
        <span
          key={index}
          style={{
            height: `${BAR_HEIGHTS[index % BAR_HEIGHTS.length]}%`,
            animationDelay: `${index * 110}ms`,
            animationDuration: `${760 + (index % 3) * 140}ms`,
          }}
        />
      ))}
    </span>
  );
}
