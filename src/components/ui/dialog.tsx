"use client";

import type { ComponentPropsWithoutRef } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { IconButton } from "@/components/ui/icon-button";
import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

interface DialogContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  showClose?: boolean;
  closeLabel?: string;
}

export function DialogContent({
  className,
  children,
  showClose = true,
  closeLabel = "Close dialog",
  ...rest
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="dialog-overlay fixed inset-0 z-50 bg-secondary/60" />
      <DialogPrimitive.Content
        className={cn(
          "dialog-content fixed top-1/2 left-1/2 z-50 max-h-[min(88dvh,46rem)] w-[calc(100vw-2rem)] max-w-lg overflow-y-auto rounded-lg border border-secondary/15 bg-neutral p-5 text-on-surface md:p-8",
          className,
        )}
        {...rest}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close asChild>
            <IconButton label={closeLabel} className="absolute top-4 right-4 bg-neutral md:top-5 md:right-5">
              <X className="size-4" aria-hidden="true" />
            </IconButton>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
