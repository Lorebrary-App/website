type Props = { className?: string };

/**
 * Neutral stand-in for art that isn't supplied yet (AGENTS.md rule 6, D-10):
 * a hairline frame with graphite construction lines. Decorative only.
 */
export function ArtPlaceholder({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 300 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      data-art-placeholder=""
      className={`block h-full w-full text-graphite-300 ${className}`}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        opacity="0.6"
      >
        <rect
          x="0.5"
          y="0.5"
          width="299"
          height="199"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 0L300 200M300 0L0 200"
          vectorEffect="non-scaling-stroke"
          opacity="0.5"
        />
      </g>
    </svg>
  );
}
