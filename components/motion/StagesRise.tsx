"use client";

import { useEffect, useRef } from "react";
import { loadMotion, reducedMotion } from "./load";

/**
 * "Building rises by stage" (D-21): as the stage row scrolls up the screen, each building is
 * drawn from the ground up (a feathered mask rising, blur to sharp) one after another, and its I–V numeral inks
 * once it stands, and the Horror genre tag is outlined in its ink while it rises. Scrolling back
 * un-builds them. Initial state is CSS (app/globals.css,
 * [data-stages]); on any failure the row is marked static and shown whole. Place inside the
 * section that holds [data-stages]. Renders nothing visible.
 */
export function StagesRise() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = ref.current?.closest("section");
    const row = section?.querySelector<HTMLElement>("[data-stages]");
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
              // A soft ink line rising from the ground, not a hard wipe: the mask edge is feathered.
              const top = t * 115;
              el.style.maskImage =
                t >= 1
                  ? "none"
                  : `linear-gradient(to top, #000 ${(top - 15).toFixed(1)}%, transparent ${top.toFixed(1)}%)`;
              el.style.filter = `blur(${((1 - t) * 1.5).toFixed(2)}px)`;
              nums[i]?.toggleAttribute("data-built", t >= 1);
            });
            // The building drawn here is Horror's: its genre tag inks while it rises.
            section?.toggleAttribute("data-rising", p > 0 && p < 1);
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
