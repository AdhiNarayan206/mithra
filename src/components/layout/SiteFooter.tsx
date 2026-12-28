import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { FOOTER_NAV } from "@/lib/constants/nav";
import { AI_DISCLAIMER, HELPLINES, SITE } from "@/lib/constants/site";

/** Public footer: dark editorial panel with real helplines, sample-data notice and AI limits. */
export function SiteFooter() {
  return (
    <footer className="dark-surface bg-secondary text-neutral">
      <div className="container-page py-12 md:py-16 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.7fr_0.7fr_1fr] lg:gap-12">
          <div>
            <Wordmark tone="light" />
            <p className="mt-5 max-w-sm font-sans text-headline-sm text-neutral">
              A calmer way through college life.
            </p>
            <p className="mt-3 max-w-sm text-body-sm text-neutral/70">{AI_DISCLAIMER}</p>
          </div>

          <nav aria-label="Explore Mithra">
            <h2 className="font-sans text-label-sm tracking-[0.08em] text-neutral/60 uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {FOOTER_NAV.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-8 items-center text-body-sm text-neutral/85 underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support and privacy">
            <h2 className="font-sans text-label-sm tracking-[0.08em] text-neutral/60 uppercase">
              Support
            </h2>
            <ul className="mt-4 space-y-3">
              {FOOTER_NAV.support.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-8 items-center text-body-sm text-neutral/85 underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-label-sm tracking-[0.08em] text-neutral/60 uppercase">
              In a hard moment
            </h2>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href={HELPLINES.teleManas.tel}
                  className="group flex items-start gap-3 rounded-sm"
                  aria-label={`Call Tele-MANAS on ${HELPLINES.teleManas.number}`}
                >
                  <Phone className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    <span className="block text-body-sm text-neutral/75">
                      Tele-MANAS · India · 24/7
                    </span>
                    <span className="font-sans text-[1.75rem] leading-tight font-medium text-neutral underline decoration-neutral/30 underline-offset-4 group-hover:text-primary group-hover:decoration-primary">
                      {HELPLINES.teleManas.number}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={HELPLINES.emergency.tel}
                  className="group flex items-start gap-3 rounded-sm"
                  aria-label={`Call emergency services on ${HELPLINES.emergency.number}`}
                >
                  <Phone className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    <span className="block text-body-sm text-neutral/75">
                      Emergency · immediate danger
                    </span>
                    <span className="font-sans text-[1.75rem] leading-tight font-medium text-neutral underline decoration-neutral/30 underline-offset-4 group-hover:text-primary group-hover:decoration-primary">
                      {HELPLINES.emergency.number}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral/15 pt-6 text-body-sm text-neutral/65 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {SITE.name} demo. Counsellors, appointments, resources and college contacts shown
            here are sample data.
          </p>
          <Link
            href="/privacy"
            className="inline-flex min-h-8 w-fit items-center gap-1.5 text-neutral/80 underline underline-offset-4 transition-colors hover:text-primary"
          >
            Privacy &amp; about
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
