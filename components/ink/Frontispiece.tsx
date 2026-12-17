import manifest from "@/public/art/manifest.json";
import { ArtPlaceholder } from "./ArtPlaceholder";

type Art = {
  width: number;
  height: number;
  variants: { width: number; height: number }[];
};
const art = (manifest as Record<string, Art | undefined>).frontispiece;

const srcSet = (ext: string) =>
  art?.variants
    .map((v) => `/art/frontispiece-${v.width}.${ext} ${v.width}w`)
    .join(", ");

/**
 * Home hero art from `pnpm assets` (public/art/manifest.json). Until hand-made art is
 * supplied (D-10) the manifest is empty and the neutral ArtPlaceholder shows instead.
 */
export function Frontispiece({ className = "" }: { className?: string }) {
  if (!art?.variants.length) return <ArtPlaceholder className={className} />;
  const fallback =
    art.variants.find((v) => v.width >= 1024) ??
    art.variants[art.variants.length - 1];
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={srcSet("avif")}
        sizes="(min-width: 768px) 60vw, 100vw"
      />
      <img
        src={`/art/frontispiece-${fallback.width}.webp`}
        srcSet={srcSet("webp")}
        sizes="(min-width: 768px) 60vw, 100vw"
        width={fallback.width}
        height={fallback.height}
        fetchPriority="high"
        alt="Pencil drawing of a library-city rising from an open book."
        className={`h-full w-full object-contain mix-blend-multiply ${className}`}
      />
    </picture>
  );
}
