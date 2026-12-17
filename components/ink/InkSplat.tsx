import { splatPath } from "./splat";

type Props = { size?: number; className?: string };

/** Decorative ink splat (docs/01 §6). Colour follows currentColor, default ink. */
export function InkSplat({ size = 32, className = "text-ink" }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={splatPath} fill="currentColor" />
    </svg>
  );
}
