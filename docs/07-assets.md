# 07 — Assets

Only Lorebrary's own art. **Never generate art with AI tools in this repo.**

| Asset | Source (app repo `jsarkanjac/Lorebrary`) | Use |
|---|---|---|
| Frontispiece — book with a city rising from it | `assets/teaser/world-from-a-book-transparent.png` (master) or ready exports `src/assets/teaser/world-{640,1024,1536}.webp` | Home hero, OG image |
| Share image | `public/social/lorebrary-share-v20261008.png` | Default OG image (or regenerate 1200×630 from the frontispiece) |
| Favicon | `public/favicon.svg` | Favicon |

The frontispiece is transparent graphite: render with `mix-blend-mode: multiply` on the paper colour.

## Export pipeline (`pnpm assets`)
`scripts/export-art.mjs` (sharp): `art-src/` → `public/art/frontispiece-{640,1024,1536,2048}.{avif,webp}` (WebP q82 / alpha 95, AVIF q55) + `public/art/manifest.json` with dimensions. Idempotent.

Hero budget: ≤ 120 KB for the variant served to phones.

## Fonts
Cormorant Garamond (display) and Crimson Pro (body), SIL OFL, via `next/font/google`. No other fonts.

## Ink splat
SVG path used on the canvas (copy into `components/ink/splat.ts`):
```
M52 8c6 0 7 9 13 10s12-6 16 0-3 12 1 17 13 4 12 11-10 6-10 12 8 11 3 16-12-1-16 4-2 13-9 13-8-9-14-10-12 7-17 2 2-12-3-16-14-2-14-9 10-8 9-14-9-11-4-16 13 1 17-4 1-13 7-15 9 6 15 5 4-13 10-13z
```
(viewBox `0 0 100 100`). Ink button shape (viewBox `0 0 200 60`):
```
M7 9 C42 3 88 7 121 3 S178 5 194 8 C199 21 197 39 196 51 C161 58 112 54 81 58 S22 56 5 53 C2 40 1 23 7 9Z
```
