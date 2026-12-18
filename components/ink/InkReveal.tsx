"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Ink-in reveals (docs/01 §7): marks [data-reveal] elements with data-revealed once they enter
 * the viewport. CSS does the motion and hides them only when <html data-js> is set and motion is
 * allowed, so without JS or under reduced motion everything is simply there. Renders nothing.
 */
export function InkReveal() {
  const pathname = usePathname(); // re-scan after client-side navigation
  // Tells the launch splash script (app/layout.tsx) that React has hydrated, so it can make the
  // site inert without changing the HTML React is about to compare against.
  useEffect(() => {
    window.dispatchEvent(new Event("lb-hydrated"));
  }, []);
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement | SVGElement>(
      "[data-reveal]:not([data-revealed])",
    );
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-revealed", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-revealed", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
