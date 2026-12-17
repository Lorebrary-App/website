# 08 — Quality and Definition of Done

A task is done only when **all** of these hold. If a check cannot run in your environment, say so in your report — don't mark it passed.

## Every task

- [ ] `pnpm lint` — 0 errors
- [ ] `pnpm typecheck` — 0 errors
- [ ] `pnpm test:e2e` — smoke tests pass (frontend-only rework: no unit-test runner, D-15)
- [ ] `pnpm build` — succeeds with `output: 'export'`; no new warnings
- [ ] No `{{TODO` left in rendered **production** output for the touched page, *or* the item is explicitly allowed (dev-only render) and logged in `10-open-decisions.md`
- [ ] Copy checked against `05-content-and-copy.md` (run `pnpm check:copy`)
- [ ] Plan ticked in `09-implementation-plan.md`

## Every page / visual task

- [ ] Playwright screenshots at **390×844, 820×1180, 1440×900** reviewed (looked at, not just generated)
- [ ] Reduced-motion screenshots match final state, no animation
- [ ] axe: 0 serious/critical
- [ ] Keyboard walk-through: all interactive elements reachable, focus visible, logical order
- [ ] 320px width + 200% zoom: no horizontal scroll, nothing cut off
- [ ] Spec acceptance list in `docs/pages/<page>.md` all checked

## Before a release candidate

- [ ] Lighthouse (Chrome DevTools, mobile) meets the budgets in `06-seo-a11y-performance.md` — Lighthouse CI was removed in the frontend-only rework (D-15); last CI run before it: 100/100/100/100, LCP ≈ 0.76 s, JS ≈ 162 KB (D-07)
- [x] WebKit Playwright project passes (closest to iPhone Safari)
- [x] All 3 pages + 404 render; sitemap lists `/`, `/contact`, `/legal`
- [x] Home has no vertical scroll at 1440×900, 1280×720, 1024×768, 820×1180
- [x] Legal page text matches `docs/pages/legal.md` word for word (test diffs rendered text against the source)
- [ ] Both functions tested against a local Wrangler / Pages dev server with a Brevo test key — done with the mock adapter (no key); a real-key run is a human step in RELEASE.md (Brevo has no sandbox keys)
- [ ] `/prototype` decision resolved and verified (see D-01) — human
- [ ] Operator email on Legal page and `CONTACT_TO` are correct — human (D-02)
- [ ] Human checks on a real iPhone (Safari) — owner: {{TODO}}

## Scripts to add

| Script | Does |
|---|---|
| `pnpm check:copy` | Fails on banned words in `app/`, `components/`, `content/`: `\bpay\w*`, `×\s?\d`, `\d(\.\d+)?x\b` in copy, `amateur`, `novice`, `lazy`, `!` at end of user-facing strings, emoji range, known third-party brand list |
| `pnpm check:todo` | In production build mode fails if `{{TODO` appears in `/out/**/*.html` |
| `pnpm test:e2e` | Playwright smoke: Chromium 390 + 1440, WebKit 1440, axe on every route |

## Test map

| Area | Unit (Vitest) | E2E (Playwright) |
|---|---|---|
| `lib/waitlist.ts` validation | ✓ | — |
| `/api/waitlist` handler (mocked Brevo) | ✓ (Request/Response objects) | — |
| Header nav + mobile menu | — | ✓ |
| Contact form happy / error paths (mocked) | — | ✓ |
| `/api/contact` handler (mocked Brevo) | ✓ | — |
| Home waitlist happy / error / `?confirmed=1` (mocked) | — | ✓ |
| Every route 200, 404 route 404 | — | ✓ |
| axe per route | — | ✓ |

## Reporting format (end of each task)

```
Done: <one line>
Changed: <files>
Verified: <commands run + results>
Not verified: <what and why>
Open: <new open decisions or TODOs>
Next: <next unticked task>
```
