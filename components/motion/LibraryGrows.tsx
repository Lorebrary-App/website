"use client";

import { useEffect, useRef } from "react";
import { Art } from "@/components/ink/Art";
import { Rule } from "@/components/ink/Rule";
import { Eyebrow } from "@/components/layout/Eyebrow";
import { library } from "@/content/home";
import { loadMotion, reducedMotion } from "./load";

const LEVELS = 10;
const captions = new Map(library.steps.map((s) => [s.level, s.caption]));
/** The caption of the last captioned level at or below this one. */
const latestCaption = (level: number) =>
  library.steps.findLast((s) => s.level <= level)?.caption ?? "";

/**
 * "Library grows on scroll" (docs/pages/home.md, D-21): a tall section with a pinned frame where the
 * app's ten Grand Library engravings ink in one after another as you scroll, earlier ones staying
 * faintly underneath. The pinned layout is pure CSS (app/globals.css, .lib) and only applies with
 * JS and motion allowed; otherwise three levels sit side by side with captions. Motion's scroll()
 * drives the levels, sets data-level (1–10) on the section and keeps the latest caption showing
 * under the pinned drawing, drifting a few pixels against it (D-23).
 */
export function LibraryGrows() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section || reducedMotion()) return;
    const track = section.querySelector<HTMLElement>(".lib-track");
    const levels = Array.from(
      section.querySelectorAll<HTMLElement>(".lib-level"),
    );
    const bar = section.querySelector<HTMLElement>(".lib-progress > span");
    const foot = section.querySelector<HTMLElement>(".lib-foot");
    const now = section.querySelector<HTMLElement>(".lib-now");
    if (!track) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    loadMotion()
      .then(({ scroll }) => {
        if (cancelled) return;
        stop = scroll(
          (p: number) => {
            const at = p * (LEVELS - 1); // 0 … 9
            levels.forEach((el, i) => {
              // The library builds up: the current level stays fully inked while the next one inks
              // in over it, and the one before fades out under it like pencil under ink. At most
              // three layers at once, so the multiplied paper stays clean.
              const d = at - i;
              const o =
                d >= 0
                  ? d < 1
                    ? 1
                    : Math.max(0, 1 - (d - 1) * 0.7)
                  : Math.max(0, 1 + d * 1.6);
              el.style.opacity = o.toFixed(3);
            });
            if (bar) bar.style.scale = `${p} 1`;
            const level = Math.round(at) + 1;
            section.dataset.level = String(level);
            const caption = latestCaption(level);
            if (now && now.textContent !== caption) now.textContent = caption;
            if (foot)
              foot.style.translate = `0 ${((0.5 - p) * 16).toFixed(1)}px`;
          },
          { target: track, offset: ["start start", "end end"] },
        );
      })
      .catch(() => section.setAttribute("data-static", "")); // fall back to the three-up layout
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <section
      ref={ref}
      id="grand-library"
      aria-labelledby="grand-library-title"
      data-level="1"
      className="lib"
    >
      <Rule />
      <div className="lib-track">
        <div className="lib-frame">
          <div data-reveal="bleed" className="pt-24 md:pt-32">
            <Eyebrow>{library.eyebrow}</Eyebrow>
            <h2
              id="grand-library-title"
              className="mt-5 max-w-[16em] text-h2 text-ink"
            >
              {library.title}
            </h2>
            <p className="mt-5 max-w-[34em] text-lead text-ink-2">
              {library.lead}
            </p>
          </div>
          <p className="sr-only">{library.description}</p>
          <div className="lib-stage">
            {Array.from({ length: LEVELS }, (_, i) => i + 1).map((n) => (
              <figure
                key={n}
                className="lib-level"
                data-step={captions.has(n) ? "" : undefined}
              >
                <Art
                  src={`/art/library/level-${n}.webp`}
                  width={960}
                  height={639}
                  alt=""
                  className="w-full"
                />
                {captions.has(n) && (
                  <figcaption className="lib-caption mt-3 text-center font-caps text-eyebrow text-ink-3">
                    {captions.get(n)}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
          <div className="lib-foot" aria-hidden="true">
            <p className="lib-now mt-3 text-center font-caps text-eyebrow text-ink-3">
              {captions.get(1)}
            </p>
            <div className="lib-progress">
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
