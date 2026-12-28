import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shared loading layout for Wellbeing and Resource detail routes. Mirrors the
 * article + side panel structure so the page doesn't jump when content arrives.
 */
export function DetailPageSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" className="mx-auto w-full max-w-5xl">
      <span className="sr-only">Loading {label}…</span>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-11 w-48 rounded-full" />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-10">
        <div className="min-w-0">
          <div className="border-b border-secondary/12 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-28 rounded-full" />
              <Skeleton className="h-4 w-24" />
            </div>
            <Skeleton className="mt-6 h-10 w-full max-w-xl" />
            <Skeleton className="mt-3 h-10 w-9/12 max-w-lg" />
            <Skeleton className="mt-5 h-5 w-full max-w-2xl" />
            <Skeleton className="mt-2 h-5 w-8/12 max-w-xl" />
          </div>

          <div className="mt-8 space-y-8">
            {Array.from({ length: 3 }).map((_, sectionIndex) => (
              <div key={sectionIndex}>
                <Skeleton className="h-6 w-52 max-w-full" />
                <div className="mt-4 space-y-2.5">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-11/12" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-9/12" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-secondary/12 bg-surface p-5">
          <Skeleton className="size-11 rounded-full" />
          <Skeleton className="mt-4 h-5 w-40" />
          <Skeleton className="mt-2 h-4 w-full" />
          <Skeleton className="mt-1.5 h-4 w-10/12" />
          <Skeleton className="mt-5 h-11 w-full rounded-full" />
          <Skeleton className="mt-2.5 h-11 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
