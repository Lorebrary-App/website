"use client";

import { useEffect } from "react";
import { loadMotion, reducedMotion } from "./load";

/**
 * Scroll-linked Home motion (D-23), through Motion's scroll(animate(…)): native ScrollTimeline
 * where the browser has it, a JS fallback elsewhere. Reversible, because it follows the scroll.
 * - [data-drift="6"]: art drifts up that many % of its height while its [data-drift-root] scrolls
 *   away (parallax), from 768px wide only.
 * - [data-drift-pass="20"]: a layer moves from -20% to +20% of its height across its root's whole
 *   pass through the viewport, so it lags the page like something far away (the city band), 768px+;
 *   [data-drift-pass-sm] sets the amount below 768px (none: still).
 * - [data-ink-words]: its [data-word] spans ink in one after another as the line scrolls up.
 * Nothing is hidden before this runs, so no JS and reduced motion keep the plain final page.
 * Renders nothing.
 */
export function ScrollStory() {
  useEffect(() => {
    if (reducedMotion()) return;
    const stops: (() => void)[] = [];
    let cancelled = false;
    loadMotion()
      .then(({ animate, scroll, stagger }) => {
        if (cancelled) return;
        // shortcut: checked once at load, not on resize; fine for a phone/desktop split.
        const wide = matchMedia("(min-width: 768px)").matches;
        for (const el of document.querySelectorAll<HTMLElement>(
          "[data-drift-pass], [data-drift-pass-sm]",
        )) {
          const d = wide ? el.dataset.driftPass : el.dataset.driftPassSm;
          if (d)
            stops.push(
              scroll(
                animate(el, { y: [`-${d}%`, `${d}%`] }, { ease: "linear" }),
                {
                  target: el.closest<HTMLElement>("[data-drift-root]") ?? el,
                  offset: ["start end", "end start"],
                },
              ),
            );
        }
        if (wide)
          for (const el of document.querySelectorAll<HTMLElement>(
            "[data-drift]",
          ))
            stops.push(
              scroll(
                animate(
                  el,
                  { y: ["0%", `-${el.dataset.drift}%`] },
                  { ease: "linear" },
                ),
                {
                  target: el.closest<HTMLElement>("[data-drift-root]") ?? el,
                  offset: ["start start", "end start"],
                },
              ),
            );
        for (const line of document.querySelectorAll<HTMLElement>(
          "[data-ink-words]",
        ))
          stops.push(
            scroll(
              animate(
                line.querySelectorAll<HTMLElement>("[data-word]"),
                // A floor of .5 and 1.5px, so a reader who stops mid-line can still read it.
                { opacity: [0.5, 1], filter: ["blur(1.5px)", "blur(0px)"] },
                { delay: stagger(0.1), ease: "linear" },
              ),
              { target: line, offset: ["start 0.9", "end 0.7"] },
            ),
          );
      })
      .catch(() => {}); // the plain page is already the final state
    return () => {
      cancelled = true;
      stops.forEach((stop) => stop());
    };
  }, []);
  return null;
}
