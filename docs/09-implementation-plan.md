# 09 — Implementation Plan

Work top to bottom. One task = one PR-sized change. Tick boxes as you go.

## Phase 0 — Scaffold
- [x] 0.1 Create Next.js app (latest stable, App Router, TS strict, ESLint, Tailwind v4, pnpm). Verify setup steps against current docs.
- [x] 0.2 `output: 'export'`; confirm `pnpm build` writes `/out`.
- [x] 0.3 Prettier + tailwind plugin; path alias `@/*`.
- [x] 0.4 Vitest; Playwright (Chromium + WebKit; 390×844, 820×1180, 1440×900, 1280×720; reduced-motion project) + `@axe-core/playwright`.
- [x] 0.5 Lighthouse CI with budgets from doc 06.
- [x] 0.6 `check:copy` script (see doc 08).

## Phase 1 — Foundations
- [x] 1.1 Tokens in `app/globals.css`, fonts via `next/font`, base type, focus ring.
- [x] 1.2 `content/site.ts` (incl. `operatorEmail`), `content/legal.md` copied verbatim from `docs/pages/legal.md`.
- [x] 1.3 `lib/seo.ts`, `sitemap.ts`, `robots.ts`, OG image.
- [x] 1.4 Art export pipeline; frontispiece variants.

## Phase 2 — Components
- [x] 2.1 `SkipLink`, `SiteHeader`, `SiteFooter`, `HomeChrome`, `Prose`.
- [x] 2.2 `InkSplat`, `InkButton`.
- [ ] 2.3 `lib/validate.ts` + tests; `TextField`, `WaitlistForm`, `ContactForm` (mock API in dev).

## Phase 3 — Pages
- [ ] 3.1 Home — one screen, no scroll (check all listed viewports).
- [ ] 3.2 Contact.
- [ ] 3.3 Legal & privacy — verbatim text, anchors, operator email from one constant.
- [ ] 3.4 404.

## Phase 4 — Backend + hardening
- [ ] 4.1 `functions/api/waitlist.ts` (Brevo double opt-in) + tests with mocked fetch.
- [ ] 4.2 `functions/api/contact.ts` (Brevo transactional) + tests.
- [ ] 4.3 Cloudflare Web Analytics beacon (no other third-party scripts).
- [ ] 4.4 `public/_headers`: CSP (self + Cloudflare analytics beacon + Google Fonts not needed since self-hosted), HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`; caching rules. `_redirects` per D-01.
- [ ] 4.5 "Before a release candidate" checks (doc 08).
- [ ] 4.6 `RELEASE.md`: env vars, Brevo setup (list, DOI template, sender, 30-day cleanup), preview deploy, checks, rollback.

## Phase 5 — Human gates (not agent work)
- [ ] Brevo account: list, DOI template, verified sender, API key, 2FA on
- [ ] Cloudflare: 2FA on; Web Analytics site token
- [ ] Resolve D-01 (`/prototype`)
- [ ] Real iPhone check
- [ ] Deploy preview → approve → production
