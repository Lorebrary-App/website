import { splatPath } from "./splat";

type Props = {
  size?: number;
  className?: string;
  /** Degrees; varies the one canvas splat without new art. */
  rotate?: number;
  /** Unlearned look: faint graphite outline instead of ink fill (docs/01 §6). */
  outline?: boolean;
  /** Ink-in once on entering the viewport (InkReveal). */
  reveal?: boolean;
};

/** Decorative ink splat (docs/01 §6). Colour follows currentColor, default ink. */
export function InkSplat({
  size = 32,
  className = "text-ink",
  rotate = 0,
  outline = false,
  reveal = false,
}: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      data-reveal={reveal ? "ink" : undefined}
      className={`shrink-0 ${className}`}
    >
      <path
        d={splatPath}
        transform={rotate ? `rotate(${rotate} 50 50)` : undefined}
        fill={outline ? "none" : "currentColor"}
        stroke={outline ? "currentColor" : undefined}
        strokeWidth={outline ? 2 : undefined}
      />
    </svg>
  );
}
