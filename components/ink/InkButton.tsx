import Link from "next/link";
import type { ComponentProps } from "react";

type Size = "sm" | "md";
type Variant = "primary" | "secondary";

// App LbButton (core/designsystem/Components.kt): 1.5px ink border, radius 12 (10 small),
// min height 48 (44 small), EB Garamond semibold, 0.97 press scale over 120ms.
const sizes: Record<Size, string> = {
  sm: "min-h-11 rounded-btn-sm px-4 text-[0.9375rem]",
  md: "min-h-12 rounded-btn px-[1.125rem] text-base",
};

const variants: Record<Variant, string> = {
  primary: "bg-ink text-on-ink hover:bg-ink-2",
  secondary: "bg-card text-ink hover:bg-paper-2",
};

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 border-[1.5px] border-ink font-body leading-tight font-semibold no-underline transition-[scale,background-color] duration-[120ms] ease-ink select-none active:scale-[0.97] disabled:cursor-default disabled:border-dashed disabled:border-rule-2 disabled:bg-transparent disabled:text-ink-3 disabled:active:scale-100";

type Common = { size?: Size; variant?: Variant };
type LinkProps = Common & { href: string; plain?: boolean } & Omit<
    ComponentProps<typeof Link>,
    "href"
  >;
type ButtonProps = Common & { href?: undefined } & ComponentProps<"button">;

/** Primary (ink) or secondary (card) button in the app's shape. Renders a link when given href. */
export function InkButton(props: LinkProps | ButtonProps) {
  const {
    size = "md",
    variant = "primary",
    className = "",
    children,
    ...rest
  } = props;
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  if (rest.href !== undefined) {
    const { plain, ...link } = rest as LinkProps;
    if (plain)
      return (
        <a href={link.href} className={cls}>
          {children}
        </a>
      );
    return (
      <Link {...link} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" {...(rest as ButtonProps)} className={cls}>
      {children}
    </button>
  );
}
