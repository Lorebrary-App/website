# 10 — Open Decisions

Agents: when you hit an unknown, add a row (status `proposed`) with your recommended default and keep building. Humans resolve.

| ID | Priority | Question | Recommended default | Status |
|---|---|---|---|---|
| D-01 | P0 | `/prototype` (current web reader) lives on the same Cloudflare Pages project as the teaser. Replacing the site would break it. | Move prototype to `prototype.lorebrary.app`; `_redirects`: `/prototype → https://prototype.lorebrary.app 301` | open |
| D-02 | P1 | Operator email will move from Gmail to a Lorebrary address | Change `content/site.ts → operatorEmail` and `CONTACT_TO` env var; update "Last updated" date on legal page | pending new address |
| D-03 | P1 | EU representative (GDPR Art. 27) for EU sign-ups | Owner accepts small risk pre-launch; revisit at company registration / app launch | accepted for now |
| D-04 | P2 | Legal review by a North Macedonian lawyer | Before app launch | planned |
| D-05 | P2 | Brevo double opt-in expiry — confirm unconfirmed contacts are removed after 30 days | Verify in Brevo; else scheduled cleanup | open |
| D-06 | P2 | Parked pages (How it works, Genres, FAQ, About) — bring back later? | Not in v1 | parked |
| D-07 | P3 | JS budget "< 110 KB gzip first load" (doc 06) is below the framework floor: the blank Next 16.5 + React 19 scaffold already ships ~145 KB (Lighthouse, 2026-12-17) | Measured release candidate (2026-12-17, all three routes): ~162 KB, of which ~145 KB is framework. Recommend a hard budget of 178 KB (RC + 10%) and keep 110 KB as a warning. Lighthouse CI was removed in the frontend-only rework (D-15); check by hand before launch | proposed |
| D-08 | P2 | Next.js pinned to 16.5.2: 16.5.3 (released 2026-12-17) is inside pnpm's minimum-release-age window | Bump to the newest release once it passes the policy; never add `minimumReleaseAgeExclude` entries | proposed |
| D-09 | P2 | `next lint` no longer exists in Next 16 (doc 02 script) | `"lint": "eslint ."` with `eslint.config.mjs` | proposed |
| D-10 | P0 | The frontispiece named in doc 07 (`world-from-a-book-*`) and probably the share image were made with an image-generation tool (app repo `assets/teaser/README.md`). AGENTS.md rule 6 forbids AI-generated art | Owner chose 2026-12-17: no AI art; OG image is wordmark-only. Interim hero visual (owner, 2026-12-17, D-17): the `InklingsPath` diagram built from the canvas splat. When hand-made art exists, swap it in `app/page.tsx` (the export script was removed in D-15) | superseded by D-18 |
| D-11 | P2 | Link hover: design system asks for the underline to "redraw left→right 200ms" | v1 fades colour and underline from graphite-900 to ink over 200ms (the two are near-identical darks); revisit if the canvas shows a visible redraw | proposed |
| D-12 | P2 | Dev forms: `next dev` has no Pages Functions, so forms there get a 404 → server-error message | Use `pnpm build && pnpm start` (wrangler pages dev, mock Brevo adapter) to try forms locally; e2e mocks `/api/*` | proposed |
| D-13 | P2 | CSP `script-src` needs `'unsafe-inline'`: Next's static export inlines ~10 hydration scripts per page that change every build. Per-page hashes don't fit `_headers` (overlapping rules are comma-joined into two enforced policies; the 404 shares `/*`) | Keep `'unsafe-inline'` for scripts only (no user content is rendered); everything else `'self'`. Upgrade path: post-build script that writes per-route hashed CSPs plus `! Content-Security-Policy` detaches | proposed |
| D-14 | P2 | Header details not in the docs: HSTS without `preload`; `/art/*` cached 1 week (file names aren't hashed); no `upgrade-insecure-requests` (redundant under HSTS, breaks WebKit on localhost) | As listed; add `preload` only once the owner commits to HTTPS on every subdomain | proposed |
| D-15 | P0 | Owner, 2026-12-17: the site is **frontend only** and reads like a commercial website: scrolling Home (hero, why, features, how it works, genres, who it's for, FAQ, closing waitlist) + Contact + Legal + 404, paper/ink style kept, lean tooling (no Lighthouse CI or sharp pipeline) | Done (docs/09 Phase 6). Supersedes the one-screen Home, the three-page scope in AGENTS.md and the product brief's "only the one-line pitch on Home" | decided |
| D-16 | P0 | Form service for the waitlist and contact forms. The legal page promises Brevo double opt-in, EU storage, unsubscribe links and 30-day cleanup | Owner, 2026-12-17: **Brevo**, via the two Pages Functions (`functions/api/*`), restored after the frontend-only rework briefly removed them. Setup in RELEASE.md | decided |
| D-17 | P1 | UX/UI pass, owner 2026-12-17: sticky header with section highlighting (docs/03 said not sticky), ink motion per docs/01 §7 (reveals, drawn rules, diagram ink-in), hero `InklingsPath` diagram instead of the placeholder | Done (docs/09 Phase 7). Motion respects reduced motion and works without JS | decided |
| D-18 | P0 | Owner, 2026-12-17: the website takes the app's whole design system (colours, IM Fell English / EB Garamond / Caveat, LbButton/LbCard/LbInput shapes, paper grain) and may use all app art and screenshots; the app now runs on iPhone and Android | Done (docs/09 Phase 8). Supersedes D-10 and AGENTS.md rules 6 and 8 as they were. Web deviation: inputs use an `ink-3` border (app `rule-2` is 2.2:1, below WCAG 1.4.11) | decided |
| D-19 | P2 | Stage names differ: the site (product brief) says Idea → Structure → Established → Institution → Masterwork; the app names stages per building (Romance: The Parlour, The House of Romance, …) and shows them as I–V | Keep the brief's names on the site with I–V numerals; owner to confirm which names are canonical before launch | proposed |
| D-20 | P2 | OG/share image is still wordmark-only (D-10) though app art is now allowed | Make a 1200×630 share image from the crest and wordmark on paper | proposed |
| D-21 | P1 | Owner, 2026-12-17: richer ink/paper/book motion (signature moments: hero ink-drop intro, library grows on scroll, buildings rise by stage, playable Inklings, page-turn gallery, ink hover, specks) and an animation library is allowed | Done (docs/09 Phase 9). **Motion**, vanilla API only and lazily loaded; `motion/react` is out because its server-rendered `style=""` breaks the CSP. Reduced motion and no-JS fallbacks for all | decided |

## Resolved

| Decision | Date |
|---|---|
| Stack: Next.js + Tailwind CSS v4, static export, Cloudflare Pages | 2026-12-16 |
| Scope: Home (one screen), Contact, Legal & privacy, 404 | 2026-12-16 |
| Operator: Jovan Sarkanjac, private individual, North Macedonia | 2026-12-16 |
| Email/contacts: Brevo, double opt-in | 2026-12-16 |
| Analytics: Cloudflare Web Analytics (cookieless) | 2026-12-16 |
| Contact page shows no email/location, signed "The Lorebrary team" | 2026-12-16 |
| Minimum age 16; retention periods and 2FA as on legal page (Claude's defaults, owner can still change) | 2026-12-16 |
