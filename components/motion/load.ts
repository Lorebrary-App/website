// Motion (D-21), vanilla API only: animate, scroll, inView, stagger. Never motion/react: its
// components render style="…" into the static HTML, which the CSP (style-src 'self') blocks. The
// vanilla API writes styles through CSSOM and Web Animations, which the CSP allows.

let motion: Promise<typeof import("./bits")> | undefined;

/** Motion in its own chunk, fetched once, after hydration. */
export function loadMotion() {
  motion ??= import("./bits");
  return motion;
}

/** True when the reader asked for less motion; callers then leave the final state as rendered. */
export function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
