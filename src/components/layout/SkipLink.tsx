/** First focusable element on every page: jump past navigation to main content. */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-secondary focus:px-4 focus:py-2.5 focus:font-mono focus:text-label-sm focus:tracking-[0.05em] focus:text-neutral focus:uppercase"
    >
      Skip to main content
    </a>
  );
}
