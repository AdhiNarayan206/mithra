import type { ComponentPropsWithRef, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FIELD_BASE =
  "w-full rounded-sm border border-secondary/20 bg-surface px-3 py-3 font-sans text-body-md text-on-surface placeholder:text-muted transition-[border-color,background-color] duration-200 hover:border-secondary/35 focus:border-secondary aria-invalid:border-error disabled:cursor-not-allowed disabled:opacity-60";

interface InputProps extends ComponentPropsWithRef<"input"> {
  invalid?: boolean;
}

export function Input({ className, invalid, ...rest }: InputProps) {
  return (
    <input
      className={cn(FIELD_BASE, "min-h-12", className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}

interface TextareaProps extends ComponentPropsWithRef<"textarea"> {
  invalid?: boolean;
}

export function Textarea({ className, invalid, rows = 4, ...rest }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      className={cn(FIELD_BASE, "min-h-28 resize-y leading-relaxed", className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}

interface SelectProps extends ComponentPropsWithRef<"select"> {
  invalid?: boolean;
}

export function Select({ className, invalid, children, ...rest }: SelectProps) {
  return (
    <div className="relative">
      <select
        className={cn(FIELD_BASE, "min-h-12 appearance-none pr-10", className)}
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
    </div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

export function describedBy(
  id: string,
  options: { hint?: string; error?: string },
): string | undefined {
  const ids = [
    options.hint ? `${id}-hint` : null,
    options.error ? `${id}-error` : null,
  ].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

/** Label + control + hint/error wrapper. Pass matching id and describedBy() to the control. */
export function Field({ id, label, hint, error, optional, className, children }: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="font-sans text-label-sm tracking-[0.06em] text-on-surface uppercase"
        >
          {label}
        </label>
        {optional && <span className="font-sans text-label-sm text-muted">Optional</span>}
      </div>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-body-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-start gap-1.5 text-body-sm text-error-text"
        >
          <span
            className="mt-2 size-1.5 shrink-0 rounded-full bg-error"
            aria-hidden="true"
          />
          {error}
        </p>
      )}
    </div>
  );
}
