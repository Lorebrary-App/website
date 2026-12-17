"use client";

import { useEffect, useRef } from "react";
import { loadMotion } from "./load";

const ease = [0.2, 0.8, 0.2, 1] as const; // --ease-ink

/**
 * Home hero intro (docs/01 §8, D-21): an ink drop falls onto the headline's last line, splashes into
 * a faint splat, then the words ink in one by one, the lead and form rise in and the app screens
 * follow. Timings after the app's WelcomeScreen. Runs only when the head script marked the page
 * html[data-intro="pending"]; always ends by setting "done", so nothing can stay hidden.
 * Place it inside the hero ([data-intro-root]). Renders nothing.
 */
export function HeroIntro() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "pending") return;
    const root = ref.current?.closest<HTMLElement>("[data-intro-root]");
    const done = () => (html.dataset.intro = "done");
    if (!root) return void done();
    const q = (k: string) =>
      Array.from(root.querySelectorAll<HTMLElement>(`[data-intro="${k}"]`));
    const drop = root.querySelector<HTMLElement>("[data-intro-drop]");
    let cancelled = false;

    loadMotion()
      .then(({ animate, stagger }) => {
        if (cancelled) return;
        const fade = (els: HTMLElement[], at: number, y = 10, duration = 0.6) =>
          els.length &&
          animate(
            els,
            { opacity: [0, 1], y: [y, 0] },
            { duration, delay: at, ease },
          );
        // Clear the CSS hold now: from here every part is driven by its own animation.
        for (const k of [
          "crest",
          "eyebrow",
          "word",
          "splat",
          "lead",
          "form",
          "shot",
        ])
          q(k).forEach((el) => (el.style.opacity = "0"));
        done();

        fade(q("crest"), 0, 14, 0.9);
        fade(q("eyebrow"), 0.15, 6);
        if (drop) {
          const fall =
            drop.getBoundingClientRect().top - root.getBoundingClientRect().top;
          animate(
            drop,
            {
              opacity: [0, 1, 1, 0],
              y: [-fall, 0, 0, 0],
              scaleY: [1.15, 1, 0.6, 0.6],
            },
            {
              duration: 0.62,
              delay: 0.1,
              times: [0, 0.75, 0.85, 1],
              ease: "easeIn",
            },
          );
        }
        animate(
          q("splat"),
          {
            opacity: [0, 1],
            scale: [0.35, 1],
            filter: ["blur(6px)", "blur(0px)"],
          },
          { duration: 0.7, delay: 0.62, ease },
        );
        animate(
          q("word"),
          { opacity: [0, 1], filter: ["blur(6px)", "blur(0px)"], y: [6, 0] },
          { duration: 0.5, delay: stagger(0.07, { startDelay: 0.3 }), ease },
        );
        fade(q("lead"), 0.85, 8);
        fade(q("form"), 0.95, 8);
        const shots = q("shot");
        if (shots.length)
          animate(
            shots,
            { opacity: [0, 1], y: [28, 0] },
            { duration: 0.8, delay: stagger(0.15, { startDelay: 0.6 }), ease },
          );
      })
      .catch(done);
    return () => {
      cancelled = true;
      done();
    };
  }, []);
  return <span ref={ref} hidden />;
}
