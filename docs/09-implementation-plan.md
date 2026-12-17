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
- [x] 2.3 `lib/validate.ts` + tests; `TextField`, `WaitlistForm`, `ContactForm` (mock API in dev).

## Phase 3 — Pages
- [x] 3.1 Home — one screen, no scroll (check all listed viewports).
- [x] 3.2 Contact.
- [x] 3.3 Legal & privacy — verbatim text, anchors, operator email from one constant.
- [x] 3.4 404.

## Phase 4 — Backend + hardening
- [x] 4.1 `functions/api/waitlist.ts` (Brevo double opt-in) + tests with mocked fetch.
- [x] 4.2 `functions/api/contact.ts` (Brevo transactional) + tests.
- [x] 4.3 Cloudflare Web Analytics beacon (no other third-party scripts).
- [x] 4.4 `public/_headers`: CSP (self + Cloudflare analytics beacon + Google Fonts not needed since self-hosted), HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`; caching rules. `_redirects` per D-01.
- [x] 4.5 "Before a release candidate" checks (doc 08).
- [x] 4.6 `RELEASE.md`: env vars, Brevo setup (list, DOI template, sender, 30-day cleanup), preview deploy, checks, rollback.

## Phase 6 — Frontend-only rework (owner, 2026-12-17, D-15)
Supersedes 0.5 Lighthouse CI and 1.4 art pipeline. (R1 also removed the functions; R7 brought them back.)
- [x] R1 Remove backend (Pages Functions, Brevo) and heavy tooling (wrangler, Lighthouse CI, Vitest, sharp scripts).
- [x] R2 Forms post to `NEXT_PUBLIC_*_ENDPOINT`; without one they say they open soon (D-16).
- [x] R3 Header nav for the scrolling Home (How it works, Genres, FAQ, Contact).
- [x] R4 Home as a scrolling landing page (`content/home.ts`).
- [x] R5 Docs, RELEASE.md, README.
- [x] R6 Playwright smoke + screenshots reviewed.
- [x] R7 Owner chose Brevo (D-16): restore `functions/api/*`, `lib/api.ts`, Vitest and wrangler; forms post to `/api/*`.

## Phase 7 — UX/UI pass (owner, 2026-12-17, D-17)
- [x] U1 Sticky header, phone second row, scroll-spy (`ActiveSection`), header button focuses the hero field.
- [x] U2 `InkReveal` + `Rule`: sections ink in, rules draw; nothing hidden without JS or under reduced motion.
- [x] U3 Hero `InklingsPath` diagram, closed paper frame, two columns from 1024px, See how it works link.
- [x] U4 Section polish: open feature grid, splat-numbered steps with ink trails, `StageMark`s, pull line, genre-ink accents, FAQ plus, framed closing.
- [x] U5 Sticky side columns on Contact and Legal; Legal highlights the current section.
- [x] U6 Tests (motion, header, scroll-spy) and docs.

## Phase 8 — App design system (owner, 2026-12-17, D-18)
- [x] A1 Tokens, fonts and paper grain from the app (`Theme.kt`, `Paper.kt`); genre inks from `Genres.kt`.
- [x] A2 `InkButton`, `TextField`, `card` utility, genre tags in the app's shapes; `StageMark` removed.
- [x] A3 App art in `public/art/` (crest, stages, genre and feature icons); screenshots in `public/screens/`.
- [x] A4 Home: crest + two app screens in the hero, icon cards, new "Inside the app" section, diagram moved to How it works, real stage art, platform copy (iPhone and Android).
- [x] A5 Docs (01, 04, 07, 10, pages/home, brief, AGENTS) and tests.

## Phase 9 — Ink, paper and book motion (owner, 2026-12-17, D-21)
- [x] M1 Motion (vanilla API, lazy chunk); ink bleed headings, eyebrow specks, ink hover on buttons.
- [x] M2 Hero ink-drop intro with a pre-paint hold and 3s failsafe.
- [x] M3 Library grows on scroll (`#grand-library`, ten engravings); buildings rise by stage.
- [x] M4 Playable Inklings; page-turn "Inside the app" gallery.
- [x] M5 e2e: showpieces with motion, CSP/console check, reduced-motion and no-JS fallbacks; docs.

## Phase 5 — Human gates (not agent work)
- [ ] Brevo account: list, DOI template, verified sender, API key, 2FA on (RELEASE.md section 2)
- [ ] Cloudflare: 2FA on; Web Analytics site token
- [ ] Resolve D-01 (`/prototype`)
- [ ] Real iPhone check
- [ ] Deploy preview → approve → production
