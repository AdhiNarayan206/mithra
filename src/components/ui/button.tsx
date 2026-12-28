import Link from "next/link";
import type { ComponentPropsWithoutRef, ComponentPropsWithRef, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "on-dark";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  className?: string;
}

const BASE_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans text-label-md font-semibold tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "min-h-[74px] bg-tertiary px-5 py-5 text-on-surface hover:bg-primary active:bg-primary md:px-7",
  secondary:
    "min-h-[74px] border border-secondary/25 px-5 py-5 text-on-surface hover:border-secondary hover:bg-surface md:px-7",
  "on-dark":
    "min-h-[74px] border border-neutral/30 px-5 py-5 text-neutral hover:border-neutral hover:bg-neutral hover:text-on-surface md:px-7",
  tertiary:
    "min-h-11 rounded-none px-0 py-2 text-body-sm normal-case tracking-normal text-on-surface underline decoration-secondary/35 underline-offset-4 hover:decoration-secondary",
};

/** Shared pill button styling for <button>, <Link> and <a>. */
export function buttonClasses({
  variant = "primary",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(BASE_BUTTON, BUTTON_VARIANTS[variant], fullWidth && "w-full", className);
}

interface ButtonProps
  extends ComponentPropsWithRef<"button">,
    Omit<ButtonStyleOptions, "className"> {
  loading?: boolean;
  loadingText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Button({
  variant = "primary",
  fullWidth = false,
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, fullWidth, className })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      <span>{loading ? (loadingText ?? children) : children}</span>
      {!loading && rightIcon}
    </button>
  );
}

interface ButtonLinkProps
  extends Omit<ComponentPropsWithoutRef<"a">, "href" | "className">,
    ButtonStyleOptions {
  href: string;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  /** Opens in a new tab for http(s) links. tel: and mailto: stay in the same tab. */
  external?: boolean;
}

export function ButtonLink({
  href,
  variant = "primary",
  fullWidth = false,
  className,
  children,
  rightIcon,
  leftIcon,
  external = false,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, fullWidth, className });
  const content = (
    <>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </>
  );

  const isProtocolLink = /^(tel:|mailto:|sms:)/.test(href);
  const isExternalHttp = external || /^https?:\/\//.test(href);

  if (isProtocolLink || isExternalHttp) {
    return (
      <a
        href={href}
        className={classes}
        {...(isExternalHttp ? { target: "_blank", rel: "noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
