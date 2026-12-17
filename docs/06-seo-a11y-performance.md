# 06 — SEO, Accessibility, Performance

## SEO

- Canonical origin: `https://www.lorebrary.app` (apex redirects to www at Cloudflare — don't fight it).
- Every page: unique title (≤ 60 chars) + description (≤ 155), canonical, OG + Twitter tags via `lib/seo.ts`.
- `app/sitemap.ts`: `/`, `/contact`, `/legal`. Exclude `/prototype`.
- `app/robots.ts`: allow all; sitemap URL. `/prototype` keeps its own `noindex`.
- JSON-LD:
  - Home: `Organization` + `WebSite` .
- One `<h1>` per page. Logical heading order.
- `<html lang="en">` (or `en-GB` once spelling decided).
- OG image 1200×630 PNG, < 300 KB. Existing share image in app repo: `public/social/lorebrary-share-v20261008.png` — reuse if approved.

## Accessibility — WCAG 2.2 AA

- Text contrast ≥ 4.5:1 (≥ 3:1 for ≥ 24px or 19px bold). Token table in design system already checked; don't introduce new text colours.
- Visible focus on everything (2px ink, 3px offset). Never `outline: none` without replacement.
- Targets ≥ 44×44 CSS px (WCAG 2.5.8 minimum is 24×24; we use 44).
- Keyboard: every control usable; mobile menu traps focus and returns it to the trigger on close; stage control uses arrow keys.
- Motion: honour `prefers-reduced-motion`; no auto-moving content longer than 5s; autoplay sequences stop on any input.
- Forms: visible labels, errors linked via `aria-describedby`, `aria-live` for status, no placeholder-as-label.
- Images: meaningful alt; decorative `alt=""`.
- Reflow at 320px width and 400% zoom with no horizontal scroll (except art may crop).
- Language of parts if any non-English text.
- Test: axe (Playwright `@axe-core/playwright`) on every route — zero serious/critical violations. Manual: VoiceOver on iOS Safari for Home + Join (human, before launch).

## Performance budgets (Lighthouse CI, mobile, simulated throttling)

| Metric | Budget |
|---|---|
| Performance score | ≥ 95 |
| Accessibility | 100 |
| Best practices | ≥ 95 |
| SEO | 100 |
| LCP | < 2.0s |
| CLS | < 0.05 |
| TBT | < 150ms |
| JS per page (gzip, first load) | < 110 KB |
| Hero art (largest variant served to mobile) | < 120 KB |
| Fonts | ≤ 4 files, `woff2`, preloaded by `next/font` |

Tactics:
- Static HTML, minimal client components (menu, stage strip, reveal, form, copy button).
- Hero art: `priority`, `fetchpriority="high"`, AVIF + WebP, sized `sizes`.
- All other art lazy, with width/height to avoid shift.
- No third-party scripts (analytics must be a single cookieless beacon if added).
- `_headers`: immutable caching for hashed assets.

The current teaser measured LCP ≈ 1.35s and CLS 0.02 on mobile — the new site must not be worse.
