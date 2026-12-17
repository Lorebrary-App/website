import { splatPath } from "./splat";

/**
 * One building stage as a splat that fills with ink from the bottom (docs/01 §6 learned vs
 * unlearned): the first stage is a bare graphite outline, the last is solid ink.
 */
export function StageMark({ step, of }: { step: number; of: number }) {
  const fill = (step - 1) / (of - 1);
  const size = 34 + step * 6;
  const clip = `stage-fill-${step}`;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      data-reveal="ink"
      className="shrink-0"
    >
      <defs>
        <clipPath id={clip}>
          <rect x="0" y={8 + 84 * (1 - fill)} width="100" height="100" />
        </clipPath>
      </defs>
      <path
        d={splatPath}
        fill="var(--color-paper)"
        stroke="var(--color-graphite-500)"
        strokeWidth={150 / size}
      />
      {fill > 0 && (
        <path
          d={splatPath}
          fill="var(--color-ink)"
          clipPath={`url(#${clip})`}
        />
      )}
    </svg>
  );
}
