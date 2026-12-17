"use client";

import { useEffect, useRef } from "react";
import { loadMotion, reducedMotion } from "./load";

/**
 * "Building rises by stage" (D-21): as the stage row scrolls up the screen, each building is
 * drawn from the ground up (clip-path, blur to sharp) one after another, and its I–V numeral inks
 * once it stands. Scrolling back un-builds them. Initial state is CSS (app/globals.css,
 * [data-stages]); on any failure the row is marked static and shown whole. Place inside the
 * section that holds [data-stages]. Renders nothing visible.
 */
export function StagesRise() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const row = ref.current
      ?.closest("section")
      ?.querySelector<HTMLElement>("[data-stages]");
    if (!row || reducedMotion()) return;
    const stages = Array.from(
      row.querySelectorAll<HTMLElement>("[data-stage]"),
    );
    const nums = Array.from(
      row.querySelectorAll<HTMLElement>("[data-stage-num]"),
    );
    let stop: (() => void) | undefined;
    let cancelled = false;
    loadMotion()
      .then(({ scroll }) => {
        if (cancelled) return;
        stop = scroll(
          (p: number) => {
            stages.forEach((el, i) => {
              const t = Math.min(1, Math.max(0, p * stages.length - i));
              el.style.clipPath = `inset(${((1 - t) * 100).toFixed(1)}% 0 0 0)`;
              el.style.filter = `blur(${((1 - t) * 3).toFixed(2)}px)`;
              nums[i]?.toggleAttribute("data-built", t >= 1);
            });
          },
          // From the row entering the screen to its bottom reaching 60% of the screen height.
          { target: row, offset: ["start end", "end 0.6"] },
        );
      })
      .catch(() => row.setAttribute("data-static", ""));
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);
  return <span ref={ref} hidden />;
}
