"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";

type Page = { id: string; caption: string; note: string; shot: ReactNode };

/**
 * "Inside the app" as a book (D-21): the left page names the screen, the right page holds the
 * screenshot; Next turns the page over the spine (rotateY), Previous turns it back. Buttons,
 * arrow keys and a horizontal swipe; no autoplay. The book layout is CSS-gated on <html data-js>
 * (app/globals.css, .book), so without JS the same markup is a scroll-snap strip with captions.
 * Under reduced motion pages change without the turn.
 */
export function PageBook({
  pages,
  label,
  prevLabel,
  nextLabel,
}: {
  pages: Page[];
  label: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const [index, setIndex] = useState(0);
  // Book semantics only once JS runs (false in the static HTML, true after hydration).
  const ready = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const swipe = useRef<number | null>(null);
  const go = (to: number) =>
    setIndex(Math.min(pages.length - 1, Math.max(0, to)));
  const page = pages[index];

  return (
    <div
      className="book"
      role={ready ? "region" : undefined}
      aria-roledescription={ready ? "carousel" : undefined}
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        else if (e.key === "ArrowLeft") go(index - 1);
        else return;
        e.preventDefault();
      }}
    >
      <ul
        className="book-pages"
        tabIndex={0}
        aria-label={label}
        onPointerDown={(e) => (swipe.current = e.clientX)}
        onPointerUp={(e) => {
          if (swipe.current === null) return;
          const dx = e.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        {pages.map((p, i) => (
          <li
            key={p.id}
            className="book-spread"
            aria-hidden={ready && i !== index ? true : undefined}
          >
            <div
              className="book-text"
              data-folded={i > index ? "" : undefined}
              data-current={i === index ? "" : undefined}
            >
              <div>
                <p className="font-caps text-eyebrow text-ink-3">
                  {i + 1} of {pages.length}
                </p>
                <h3 className="mt-3 text-h3 text-ink">{p.caption}</h3>
                <p className="mt-2 text-body text-ink-2">{p.note}</p>
              </div>
            </div>
            <figure
              className="book-page"
              data-folded={i < index ? "" : undefined}
              data-current={i === index ? "" : undefined}
            >
              {p.shot}
              <figcaption className="book-caption mt-3 text-center font-caps text-eyebrow text-ink-3">
                {p.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="book-controls">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            aria-label={prevLabel}
            className="book-turn"
          >
            <Arrow flip />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === pages.length - 1}
            aria-label={nextLabel}
            className="book-turn"
          >
            <Arrow />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {ready && `Screen ${index + 1} of ${pages.length}: ${page.caption}`}
        </p>
      </div>
    </div>
  );
}

const noop = () => () => {};

/** Hand-drawn arrow (docs/01 §9 icons), pointing right unless flipped. */
function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      focusable="false"
      className={flip ? "-scale-x-100" : undefined}
    >
      <path
        d="M4 12.3c5.1-.3 10.4.2 15.4-.2M13.6 6.4c2 2.1 4 3.9 5.9 5.8-1.9 1.8-3.9 3.6-5.8 5.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
