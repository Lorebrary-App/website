"use client";

import { useEffect } from "react";

/**
 * Scroll-spy: the section whose top has passed 35% of the viewport is "current"; its link in any
 * nav marked data-spy gets aria-current="location". Renders nothing. Pass every section id in
 * document order, so links clear while you read a section that has no link.
 */
export function ActiveSection({ ids }: { ids: string[] }) {
  const key = ids.join(" ");
  useEffect(() => {
    const list = key.split(" ");
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      document
        .querySelectorAll<HTMLAnchorElement>("[data-spy] a[href*='#']")
        .forEach((a) => {
          if (a.hash.slice(1) === current)
            a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);
  return null;
}
