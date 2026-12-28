import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-neutral">
      <SkipLink />
      <SiteHeader />
      <main id="main-content" className="container-page flex-1 py-16 md:py-24">
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow">404 · This page isn&apos;t here</p>
          <h1 className="mt-3 font-sans text-headline-lg text-on-surface">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-4 max-w-xl text-body-md text-muted">
            The link may be old, or the page may have moved. Nothing is wrong with the rest of
            Mithra — you can head back to the app or start again from the beginning.
          </p>
          <EmptyState
            className="mt-8"
            icon={Compass}
            title="Let's get you back on a path."
            description="Try Home for your mood check-in, or return to the landing page to see everything Mithra can do."
            action={
              <>
                <Link href="/home" className={buttonClasses({ className: "min-h-12 px-6 py-3 text-label-sm" })}>
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  <span>Go to Home</span>
                </Link>
                <Link
                  href="/"
                  className={buttonClasses({
                    variant: "secondary",
                    className: "min-h-12 px-6 py-3 text-label-sm",
                  })}
                >
                  <span>Back to landing</span>
                </Link>
              </>
            }
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
