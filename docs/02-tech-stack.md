# 02 — Tech Stack

> **Update 2026-12-17 (D-15, D-16, owner):** lean tooling. Lighthouse CI and the sharp art pipeline were removed; the Brevo Pages Functions, wrangler and Vitest stay. Scripts: `dev`, `build`, `start` (`wrangler pages dev out`), `lint`, `typecheck`, `format`, `format:check`, `test`, `test:e2e`, `check:copy`, `check:todo`, `verify`.

## Summary

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js**, latest stable, App Router | Requested. Static export keeps hosting simple and fast |
| Language | **TypeScript**, `strict: true` | Safety for agents and humans |
| Styling | **Tailwind CSS v4** | Requested. CSS-first tokens in `@theme` |
| Fonts | `next/font/google` — IM Fell English, IM Fell English SC, EB Garamond, Caveat (the app's, D-18) | Self-hosted at build, no layout shift |
| Output | `output: 'export'` → `/out` | Pure static files |
| Hosting | **Cloudflare Pages** | Current lorebrary.app host |
| Forms API | Two **Cloudflare Pages Functions**: `functions/api/waitlist.ts`, `functions/api/contact.ts` | Only dynamic pieces |
| Email + contacts | **Brevo** (EU-hosted) via its REST API, key in env `BREVO_API_KEY` | Waitlist list with double opt-in; contact messages as transactional email |
| Package manager | **pnpm** | Fast, strict |
| Lint/format | ESLint (Next config) + Prettier + `prettier-plugin-tailwindcss` | Consistent class order |
| Unit tests | **Vitest** | Also used in the app repo |
| Browser tests | **Playwright** (Chromium + WebKit) | WebKit ≈ iPhone Safari |
| Perf budgets | **Lighthouse CI** | Already used in the app repo |
| Images | `sharp` script → responsive WebP/AVIF in `public/art/` | `next/image` optimisation is unavailable in static export |
| Analytics | **Cloudflare Web Analytics** (cookieless beacon) | No consent banner needed; promised on the legal page |
| Animation | **Motion** (`motion`), vanilla `animate`/`scroll`/`stagger` only (D-21) | Loaded lazily in its own chunk after hydration; `motion/react` is not allowed (inline styles break the CSP) |

Before installing, check current stable versions (`npm view next version`, `npm view tailwindcss version`) and read each tool's current install docs. Do not rely on remembered setup steps — Next.js and Tailwind setup changes between majors.

## Not allowed without asking

UI kits (shadcn, MUI, Chakra), icon libraries, animation libraries other than Motion (D-21: vanilla API only), CSS-in-JS, state managers, CMS, i18n libs, cookie banners, Google Analytics/Tag Manager, any tracking pixel.

## Folder structure

```
lorebrary-web/
├─ AGENTS.md  CLAUDE.md  GEMINI.md  README.md
├─ .cursor/rules/lorebrary-web.mdc
├─ docs/                      # this spec pack
├─ app/
│  ├─ layout.tsx              # fonts, <html lang="en">, analytics beacon (Home has its own chrome)
│  ├─ globals.css             # Tailwind import + @theme tokens
│  ├─ page.tsx                # Home (one screen)
│  ├─ contact/page.tsx
│  ├─ legal/page.tsx          # renders content/legal.md
│  ├─ not-found.tsx
│  ├─ sitemap.ts  robots.ts
│  └─ opengraph-image.png     # static, 1200×630
├─ components/
│  ├─ layout/   (SiteHeader, SiteFooter, SkipLink, Prose)
│  ├─ ink/      (InkSplat, InkButton)
│  └─ forms/    (WaitlistForm, ContactForm, TextField)
├─ content/
│  ├─ site.ts                 # name, url, nav, operatorEmail
│  └─ legal.md                # verbatim text from docs/pages/legal.md
├─ lib/
│  ├─ validate.ts             # shared email/message validation (client + functions)
│  ├─ seo.ts                  # buildMetadata()
├─ functions/api/waitlist.ts  # Pages Function → Brevo double opt-in
├─ functions/api/contact.ts   # Pages Function → Brevo transactional email
├─ art-src/                   # original art masters (never edited, git-lfs if large)
├─ public/
│  ├─ art/                    # generated responsive exports
│  └─ _headers  _redirects    # Cloudflare rules
├─ scripts/export-art.mjs     # sharp pipeline
└─ tests/
   ├─ unit/                   # vitest
   └─ e2e/                    # playwright
```

## Config essentials

`next.config.ts`
```ts
const config = {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true }, // we ship pre-sized art
  reactStrictMode: true,
};
export default config;
```

`package.json` scripts
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "npx serve out",
  "lint": "next lint",
  "typecheck": "tsc --noEmit",
  "test": "vitest run",
  "test:e2e": "playwright test",
  "lhci": "lhci autorun",
  "assets": "node scripts/export-art.mjs"
}
```
(If the installed Next.js version has changed the lint command, use what its docs say.)

## API contracts

Shared: JSON in/out, `POST` only, same-origin only (check `Origin`), honeypot field `company` (filled → return success, do nothing), simple rate limit per IP (in-memory/KV, e.g. 5/min) → `429`. Never log or store IPs or message bodies beyond the request.

### `POST /api/waitlist`
Request `{ email, company? }` → Brevo **double opt-in** endpoint (`/v3/contacts/doubleOptinConfirmation`) with list `BREVO_LIST_ID`, template `BREVO_DOI_TEMPLATE_ID`, redirect `https://www.lorebrary.app/?confirmed=1`.

| Case | Response |
|---|---|
| Valid / already on list | `200 { ok: true }` (same reply — don't reveal membership) |
| Invalid email | `400 { ok: false, error: "invalid_email" }` |
| Rate limited | `429` |
| Brevo/server error | `502 { ok: false, error: "server" }` |

Home shows a small confirmation line when loaded with `?confirmed=1`: `You're on the list. We'll write when Lorebrary opens.`
Unconfirmed contacts must be removed after 30 days (Brevo handles DOI expiry; verify setting, else add a scheduled cleanup) — the legal page promises it.

### `POST /api/contact`
Request `{ name?, email, message, company? }`. Limits: name ≤ 100, message 1–5000 chars. Sends Brevo transactional email (`/v3/smtp/email`) to `CONTACT_TO` with `replyTo` = sender, subject `Lorebrary contact: <name or email>`.
Responses as above (`invalid_email`, `empty_message`).

### Env vars
`BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_DOI_TEMPLATE_ID`, `CONTACT_TO`, `CONTACT_FROM` (verified Brevo sender). Local dev: mock adapter when `BREVO_API_KEY` is missing.

## Cloudflare

- `public/_headers`: security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`), long cache for `/_next/static/*` and `/art/*`.
- `public/_redirects`: apex → www handled at Cloudflare (don't duplicate). **`/prototype` must keep working** — see open decisions before deploying.
- Deployment is done by a human. Agents only make sure `pnpm build` produces a correct `/out`.

## Browser support

Last 2 versions of Safari (iOS + macOS), Chrome, Firefox, Edge. iPhone Safari is the priority.
