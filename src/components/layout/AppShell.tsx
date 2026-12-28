"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { AppFooter } from "@/components/layout/AppFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { UrgentHelpButton } from "@/components/safety/UrgentHelpButton";
import { APP_NAV } from "@/lib/constants/nav";
import { HELPLINES } from "@/lib/constants/site";
import { isNavActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function DesktopRail({ pathname }: { pathname: string }) {
  const privacyActive = isNavActive(pathname, "/privacy");

  return (
    <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto border-r border-secondary/10 px-5 py-7 lg:flex xl:px-6">
      <Wordmark className="px-2" />

      <p className="eyebrow mt-10 px-3">Your space</p>
      <nav aria-label="App sections" className="mt-3">
        <ul className="space-y-1">
          {APP_NAV.map((item) => {
            const active = isNavActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center gap-3 rounded-md px-3 py-2.5 text-body-sm transition-colors duration-200",
                    active
                      ? "bg-secondary text-neutral"
                      : "text-on-surface hover:bg-surface",
                  )}
                >
                  <Icon
                    className={cn("size-[1.125rem] shrink-0", active && "text-primary")}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-3 pt-8">
        <div className="rounded-md border border-secondary/15 bg-surface p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-on-surface" aria-hidden="true" />
            <p className="font-sans text-label-sm tracking-[0.05em] text-on-surface uppercase">
              Private by design
            </p>
          </div>
          <p className="mt-2 text-body-sm text-muted">
            Chats and mood check-ins stay in memory and clear when you reload.
          </p>
          <Link
            href="/privacy"
            aria-current={privacyActive ? "page" : undefined}
            className="mt-3 inline-flex min-h-8 items-center gap-1.5 text-body-sm text-on-surface underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
          >
            Privacy &amp; about
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <p className="px-1 text-[0.6875rem] leading-4 tracking-[0.04em] text-muted uppercase">
          Mithra is an AI companion, not a therapist.
        </p>
      </div>
    </aside>
  );
}

function AppTopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-secondary/10 bg-neutral">
      <div className="flex h-16 items-center justify-between gap-3 px-5 md:px-8 lg:h-20 lg:px-10 xl:px-14">
        <div className="lg:hidden">
          <Wordmark />
        </div>

        <p className="hidden items-center gap-2 font-sans text-label-sm tracking-[0.06em] text-muted uppercase lg:flex">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          AI companion · Not a therapist
        </p>

        <div className="flex items-center gap-3 md:gap-5">
          <p className="hidden text-body-sm text-muted xl:block">
            Tele-MANAS{" "}
            <a href={HELPLINES.teleManas.tel} className="text-link font-semibold text-on-surface">
              14416
            </a>{" "}
            · Emergency{" "}
            <a href={HELPLINES.emergency.tel} className="text-link font-semibold text-on-surface">
              112
            </a>
          </p>
          <UrgentHelpButton />
        </div>
      </div>
    </header>
  );
}

function MobileTabBar({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="App sections"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-secondary/15 bg-neutral pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid grid-cols-6">
        {APP_NAV.map((item) => {
          const active = isNavActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <li key={item.href} className="min-w-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="flex min-h-[60px] flex-col items-center justify-center gap-1.5 px-0.5 py-2"
              >
                <span
                  className={cn(
                    "grid h-7 w-10 place-items-center rounded-full transition-colors duration-200",
                    active ? "bg-secondary text-primary" : "text-muted",
                  )}
                >
                  <Icon className="size-[1.125rem]" aria-hidden="true" />
                </span>
                <span
                  className={cn(
                    "max-w-full truncate font-sans text-[0.625rem] leading-none tracking-[0.02em] uppercase",
                    active ? "text-on-surface" : "text-muted",
                  )}
                >
                  {item.shortLabel}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** App chrome: desktop rail, sticky top bar with Urgent help, mobile tab bar, slim footer. */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh bg-neutral lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <SkipLink />
      <DesktopRail pathname={pathname} />
      <div className="flex min-h-dvh min-w-0 flex-col">
        <AppTopBar />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 px-5 pt-6 pb-10 focus:outline-none md:px-8 md:pt-8 lg:px-10 lg:pt-10 lg:pb-14 xl:px-14"
        >
          {children}
        </main>
        <AppFooter />
        <MobileTabBar pathname={pathname} />
      </div>
    </div>
  );
}
