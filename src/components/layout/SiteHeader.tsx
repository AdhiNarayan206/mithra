import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { UrgentHelpButton } from "@/components/safety/UrgentHelpButton";
import { SITE_NAV } from "@/lib/constants/nav";

/** Sticky public header for Landing and Privacy. Every page keeps Urgent help in view. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-secondary/10 bg-neutral">
      <div className="container-page flex h-[68px] items-center justify-between gap-4 md:h-20">
        <Wordmark />

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-8">
          {SITE_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-label-sm tracking-[0.05em] text-muted uppercase transition-colors duration-200 hover:text-on-surface"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <Link
            href="/home"
            className="hidden font-mono text-label-sm tracking-[0.05em] text-on-surface uppercase underline decoration-secondary/30 underline-offset-4 transition-colors hover:decoration-secondary lg:inline-flex"
          >
            Open the app
          </Link>
          <UrgentHelpButton />
        </div>
      </div>
    </header>
  );
}
