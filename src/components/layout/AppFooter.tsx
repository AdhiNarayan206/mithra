import Link from "next/link";
import { AI_DISCLAIMER, HELPLINES } from "@/lib/constants/site";

/** Slim footer inside the app shell; leaves room for the mobile tab bar. */
export function AppFooter() {
  return (
    <footer className="mt-auto border-t border-secondary/10 px-5 pt-6 pb-28 md:px-8 lg:px-10 lg:pb-8 xl:px-14">
      <div className="flex flex-col gap-3 text-body-sm text-muted xl:flex-row xl:items-start xl:justify-between xl:gap-8">
        <div className="max-w-3xl space-y-1.5">
          <p>{AI_DISCLAIMER}</p>
          <p>
            Sample counsellors, appointments and college contacts. In an emergency call{" "}
            <a
              href={HELPLINES.emergency.tel}
              className="text-link font-semibold text-on-surface"
            >
              112
            </a>
            ; for mental health support call Tele-MANAS{" "}
            <a
              href={HELPLINES.teleManas.tel}
              className="text-link font-semibold text-on-surface"
            >
              14416
            </a>
            .
          </p>
        </div>
        <Link
          href="/privacy"
          className="inline-flex min-h-8 w-fit shrink-0 items-center text-body-sm text-on-surface underline decoration-secondary/30 underline-offset-4 hover:decoration-secondary"
        >
          Privacy &amp; about
        </Link>
      </div>
    </footer>
  );
}
