"use client";

/**
 * Adapted from React Bits — Source Stack (https://reactbits.dev/micro/source-stack).
 * Changes for Mithra: Hugeicons swapped for lucide-react, links use next/link,
 * colours and radii mapped to Mithra tokens, 44px targets, and the citation data
 * is the chat's SourceRef shape. See README → Credits.
 */

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  FileText,
} from "lucide-react";
import type { SourceRef } from "@/services/types";
import { cn } from "@/lib/utils";

interface SourceStackProps {
  sources: SourceRef[];
  className?: string;
}

const SIZE = 44;
const OVERLAP = 18;
const LIMIT = 3;
const CLOSED_EXTRA = 128;
const STEP = SIZE - Math.min(SIZE * 0.6, OVERLAP);

function SourceGlyph({ source }: { source: SourceRef }) {
  if (source.kindLabel.toLowerCase() === "resource") {
    return <FileText className="size-4" aria-hidden="true" />;
  }
  return <BookOpen className="size-4" aria-hidden="true" />;
}

export function SourceStack({ sources, className }: SourceStackProps) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const reduce = useReducedMotion();

  const count = sources.length;
  const index = Math.max(0, Math.min(active, count - 1));
  const selected = sources[index];
  const open = expanded && count > 0;
  const limit = Math.min(LIMIT, count);
  const first = Math.max(0, Math.min(index - 1, count - limit));
  const closedWidth = SIZE + STEP * Math.max(0, limit - 1);
  const time = reduce ? 0 : 0.34;
  const spring = time
    ? ({ type: "spring" as const, duration: time, bounce: 0 } as const)
    : ({ duration: 0 } as const);
  const fade = { duration: time * 0.55 };

  function toggle(next: boolean) {
    setExpanded(next);
  }

  function select(next: number, dir: number, focus = false) {
    const target = (count + next) % count;
    if (target === index) return;
    setDirection(dir);
    setActive(target);
    if (focus) {
      requestAnimationFrame(() => {
        ref.current
          ?.querySelector<HTMLButtonElement>(`[data-source="${target}"]`)
          ?.focus({ preventScroll: true });
      });
    }
  }

  useEffect(() => {
    if (!open) return;
    const node = ref.current;
    if (!node) return;
    const outside = (event: PointerEvent) => {
      if (!node.contains(event.target as Node)) setExpanded(false);
    };
    const doc = node.ownerDocument;
    doc.addEventListener("pointerdown", outside);
    return () => doc.removeEventListener("pointerdown", outside);
  }, [open]);

  if (!selected) return null;

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      toggle(false);
      trigger.current?.focus();
      return;
    }
    if (!open || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const dir = event.key === "ArrowRight" || event.key === "End" ? 1 : -1;
    select(
      event.key === "Home" ? 0 : event.key === "End" ? count - 1 : index + dir,
      dir,
      (event.target as HTMLElement).hasAttribute("data-source"),
    );
  }

  return (
    <div
      ref={ref}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative w-full max-w-[21rem] text-on-surface [container-type:inline-size]",
        className,
      )}
      style={{ "--ss-size": `${SIZE}px` } as CSSProperties}
    >
      <motion.div
        initial={false}
        animate={{
          width: open ? "100%" : Math.min(closedWidth + CLOSED_EXTRA, 280),
          borderRadius: open ? 12 : 999,
        }}
        transition={spring}
        className="max-w-full overflow-hidden border border-secondary/15 bg-surface"
      >
        <div className="relative flex h-[calc(var(--ss-size)+12px)] items-center">
          <button
            ref={trigger}
            type="button"
            aria-expanded={open}
            aria-controls={id}
            aria-label={open ? `Collapse ${count} sample sources` : `Show ${count} sample sources`}
            onClick={() => toggle(!open)}
            className="absolute inset-0 z-0 flex cursor-pointer touch-manipulation items-center justify-between gap-2 rounded-full pr-1 pl-0 text-left"
          >
            <motion.span
              aria-hidden="true"
              className="overflow-hidden text-ellipsis whitespace-nowrap pl-3 font-mono text-label-sm tracking-[0.03em] uppercase"
              initial={false}
              animate={{ opacity: open ? 0 : 1, x: open ? 10 : 0 }}
              transition={{ duration: time * 0.28, delay: open ? 0 : time * 0.32 }}
              style={{ paddingLeft: closedWidth + 12 }}
            >
              {count} {count === 1 ? "source" : "sources"}
            </motion.span>
            <motion.span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-secondary/5"
              initial={false}
              animate={{ rotate: open ? 180 : 0 }}
              transition={spring}
            >
              <ChevronDown className="size-4" />
            </motion.span>
          </button>

          {sources.slice(first, first + limit).map((source, i) => {
            const n = first + i;
            const chosen = n === index;
            return (
              <motion.button
                key={`${source.slug}-${n}`}
                type="button"
                data-source={n}
                aria-label={`Source ${n + 1}: ${source.title}`}
                aria-hidden={!open}
                aria-pressed={chosen}
                disabled={!open}
                tabIndex={chosen && open ? 0 : -1}
                onClick={() => select(n, Math.sign(n - index))}
                initial={false}
                animate={{
                  x: i * (open ? SIZE + 8 : STEP),
                  scale: open && !chosen ? 0.9 : 1,
                  opacity: open && !chosen ? 0.7 : 1,
                }}
                whileHover={!reduce && open ? { scale: 1.04, opacity: 1 } : undefined}
                whileTap={reduce ? undefined : { scale: 0.94 }}
                transition={spring}
                style={{ zIndex: open ? limit + 1 + i : limit - i, pointerEvents: open ? "auto" : "none" }}
                className="absolute left-[6px] z-10 grid size-[var(--ss-size)] cursor-pointer touch-manipulation place-items-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-full place-items-center overflow-hidden rounded-full ring-[2.5px] ring-surface",
                    source.kindLabel.toLowerCase() === "resource"
                      ? "bg-primary text-on-surface"
                      : "bg-secondary text-neutral",
                  )}
                >
                  <SourceGlyph source={source} />
                </span>
                <motion.span
                  aria-hidden="true"
                  className="absolute -bottom-1 h-0.5 w-3 rounded-full bg-on-surface"
                  initial={false}
                  animate={{ scaleX: open && chosen ? 1 : 0 }}
                  transition={spring}
                />
              </motion.button>
            );
          })}

          <motion.div
            className="absolute right-10 z-20 flex items-center gap-0.5"
            aria-hidden={!open || count === 1}
            inert={!open || count === 1}
            initial={false}
            animate={{ opacity: open && count > 1 ? 1 : 0, x: open ? 0 : 10 }}
            transition={{ duration: time * 0.32, delay: open ? time * 0.26 : 0 }}
          >
            <button
              type="button"
              aria-label="Previous source"
              onClick={() => select(index - 1, -1)}
              className="grid size-11 touch-manipulation place-items-center rounded-full text-on-surface transition-colors duration-150 hover:bg-secondary/5"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next source"
              onClick={() => select(index + 1, 1)}
              className="grid size-11 touch-manipulation place-items-center rounded-full text-on-surface transition-colors duration-150 hover:bg-secondary/5"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        <motion.div
          id={id}
          className="grid grid-cols-[minmax(0,1fr)] overflow-hidden"
          aria-hidden={!open}
          inert={!open}
          initial={false}
          animate={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
          transition={{ ...spring, opacity: fade }}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="relative mt-2 overflow-hidden rounded-md border border-secondary/12 bg-neutral">
              <Link
                href={selected.href}
                aria-live="polite"
                className="block min-h-11 w-full min-w-0 p-4 text-on-surface focus-visible:outline-offset-[-3px]"
              >
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.span
                    key={index}
                    className="flex flex-col"
                    custom={direction}
                    initial={{ opacity: 0, x: reduce ? 0 : direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit="leave"
                    variants={{
                      leave: (dir: number) => ({
                        opacity: 0,
                        x: reduce ? 0 : -dir * 20,
                        pointerEvents: "none" as const,
                        transition: { duration: time * 0.36 },
                      }),
                    }}
                    transition={{ ...spring, opacity: fade }}
                  >
                    <span className="flex items-center justify-between gap-3 font-mono text-[0.6875rem] leading-4 tracking-[0.06em] text-muted uppercase">
                      <span>{selected.kindLabel} · Sample</span>
                      <span>
                        {index + 1} / {count}
                      </span>
                    </span>
                    <span className="mt-1.5 flex items-start justify-between gap-3 font-sans text-[0.9375rem] leading-snug font-medium text-on-surface">
                      {selected.title}
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 text-body-sm text-muted">{selected.meta}</span>
                  </motion.span>
                </AnimatePresence>
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
