"use client";

import { useEffect } from "react";

/**
 * Ink hover: tells each [data-ink-hover] element where the pointer entered or left (--ink-x/--ink-y),
 * so its .ink-layer spreads from that point and soaks back towards where the pointer went
 * (app/globals.css). CSSOM custom properties, which the CSP allows. Renders nothing.
 */
export function InkHover() {
  useEffect(() => {
    const place = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element).closest<HTMLElement>("[data-ink-hover]");
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--ink-x", `${e.clientX - box.left}px`);
      el.style.setProperty("--ink-y", `${e.clientY - box.top}px`);
    };
    document.addEventListener("pointerover", place);
    document.addEventListener("pointerout", place);
    return () => {
      document.removeEventListener("pointerover", place);
      document.removeEventListener("pointerout", place);
    };
  }, []);
  return null;
}
