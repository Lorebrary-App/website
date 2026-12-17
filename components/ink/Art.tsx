import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"img">, "width" | "height" | "alt"> & {
  src: string;
  width: number;
  height: number;
  /** "" for decorative art. */
  alt: string;
};

/**
 * Pre-sized app art or screenshot (docs/07). A plain <img>, not next/image: next/image always adds
 * style="color:transparent", which the CSP (style-src 'self', no inline styles) blocks. Lazy by default.
 */
export function Art({ alt, loading = "lazy", ...props }: Props) {
  // eslint-disable-next-line @next/next/no-img-element -- see the comment above
  return <img alt={alt} loading={loading} decoding="async" {...props} />;
}
