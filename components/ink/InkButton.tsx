import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { buttonPath } from "./splat";

type Size = "sm" | "md";

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-5 text-small",
  md: "min-h-12 px-7 text-body",
};

const base =
  "group relative inline-flex shrink-0 items-center justify-center font-body font-semibold text-paper no-underline select-none disabled:cursor-default";

/** Ink shape behind the label. Bleeds a few px wider on hover (120ms, off under reduced motion). */
function Ink() {
  return (
    <svg
      viewBox="0 0 200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 h-full w-full text-ink transition-transform duration-[120ms] ease-ink group-hover:scale-x-[1.04] group-hover:scale-y-[1.08] group-disabled:opacity-80"
    >
      <path d={buttonPath} fill="currentColor" />
    </svg>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <span className="relative">{children}</span>;
}

type LinkProps = { href: string; size?: Size; plain?: boolean } & Omit<
  ComponentProps<typeof Link>,
  "href"
>;
type ButtonProps = { href?: undefined; size?: Size } & ComponentProps<"button">;

/** Primary button: paper text on an irregular ink shape (docs/04). Renders a link when given href. */
export function InkButton(props: LinkProps | ButtonProps) {
  const { size = "md", className = "", children, ...rest } = props;
  const cls = `${base} ${sizes[size]} ${className}`;
  if (rest.href !== undefined) {
    const { plain, ...link } = rest as LinkProps;
    if (plain)
      return (
        <a href={link.href} className={cls}>
          <Ink />
          <Label>{children}</Label>
        </a>
      );
    return (
      <Link {...link} className={cls}>
        <Ink />
        <Label>{children}</Label>
      </Link>
    );
  }
  return (
    <button type="button" {...(rest as ButtonProps)} className={cls}>
      <Ink />
      <Label>{children}</Label>
    </button>
  );
}
