/** First focusable element on every page; visible on focus. Targets <main id="main">. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only bg-paper px-4 py-2 text-ink underline focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-30"
    >
      Skip to content
    </a>
  );
}
