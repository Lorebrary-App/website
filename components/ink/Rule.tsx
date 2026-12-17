/** Hand-drawn divider (docs/01 §8): a slightly wavering graphite line that draws itself in once. */
export function Rule({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 6"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      data-reveal="draw"
      className={`block h-1.5 w-full text-graphite-300 ${className}`}
    >
      <path
        d="M0 3.4C120 2.2 240 4.3 380 3.1S640 2.4 780 3.6 930 2.8 1000 3.2"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="1"
        pathLength={1}
      />
    </svg>
  );
}
