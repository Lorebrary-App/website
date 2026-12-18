# AGENTS.md — Lorebrary Website

Canonical instructions for every AI coding agent working in this repo (Claude Code, Codex, Cursor, Gemini CLI, others).
`CLAUDE.md`, `GEMINI.md` and `.cursor/rules/lorebrary-web.mdc` point here. If they ever disagree, **this file wins**.

## What this repo is

The public marketing website for **Lorebrary** — a gamified reading app for iPhone and Android. Every word you read grows a hand-drawn library-city and unlocks talent paths called **Inklings**.

The site is **pre-launch** and reads like a commercial website (owner decision 2026-12-17, D-15): a scrolling landing page (Home: hero + waitlist, why, features, how it works, genres, who it's for, FAQ, closing waitlist), Contact, Legal & privacy, and a 404. Its job: make a reader feel the idea, then join the waitlist. The only backend is two Pages Functions for the forms (D-16).

Visual reference: the app's design system (D-18, `docs/01-design-system.md`) and the page specs. Layout and copy come from the page specs; behaviour from the specs.

This is **not** the app. The app lives in a separate repo (`Lorebrary/LorebraryMobile`, Kotlin Multiplatform + Compose; a clone may sit next to this folder). Never import app code. Copy design tokens, art and screenshots only (see `docs/01-design-system.md`, `docs/07-assets.md`).

## Stack (locked)

- Next.js (latest stable), App Router, TypeScript strict
- Tailwind CSS v4 (CSS-first `@theme` tokens)
- Static export (`output: 'export'`) to Cloudflare Pages
- Two Cloudflare Pages Functions: `/api/waitlist` and `/api/contact`, both calling the Brevo API (D-16)
- Brevo (email + contacts), Cloudflare Web Analytics (cookieless, env-gated)
- ESLint, Prettier, Vitest (function units), Playwright (browser)

Full detail: `docs/02-tech-stack.md`. Do not add dependencies outside that file without asking.

## Read before you code

| Need | File |
|---|---|
| What Lorebrary is, audience, voice | `docs/00-product-brief.md` |
| Colors, type, spacing, motion, components look | `docs/01-design-system.md` |
| Stack, folders, scripts, config | `docs/02-tech-stack.md` |
| Routes and navigation | `docs/03-sitemap.md` |
| One spec per page | `docs/pages/home.md`, `contact.md`, `legal.md`, `not-found.md` |
| Shared components | `docs/04-components.md` |
| Copy rules + glossary | `docs/05-content-and-copy.md` |
| SEO, accessibility, performance | `docs/06-seo-a11y-performance.md` |
| Art files and exports | `docs/07-assets.md` |
| Definition of done, tests | `docs/08-quality-and-definition-of-done.md` |
| Build order | `docs/09-implementation-plan.md` |
| Unresolved questions | `docs/10-open-decisions.md` |

## Hard rules

1. **Never write the word "pay"** in any user-facing copy, alt text or metadata. Use "unlock", "spend", "earn".
2. **Bonuses are percentages**: "+25%", never "×1.25" or "1.25".
3. **Knowledge is written as K** after any increase: "+2% K". Talent effect text follows the long tooltip form: "Increases K from Horror reading by 2%."
4. **No belittling words** about readers ("amateur", "casual reader", "lazy"). Lorebrary flatters the habit, never shames it.
5. **No invented product facts.** Numbers, mechanics and features come only from `docs/00-product-brief.md`. If you need a fact that isn't there, add it to `docs/10-open-decisions.md` and use a clearly marked placeholder (`{{TODO: …}}`). Never ship a placeholder to production.
6. **The app's art, plus owner-made AI art as a proof of concept.** Use art and screenshots from the app (D-18, `docs/07-assets.md`). AI art is allowed only as a proof of concept (D-24): the owner makes it, agents never generate any; it lives in `public/art/poc/`, every file listed in docs/07 as "AI, proof of concept"; never for the crest or the wordmark; it replaces no app art without the owner's approval.
7. **No third-party brand names** in site copy (no game titles, no "Kindle", no "Goodreads"). Say "video-game talent trees", "your e-reader".
8. **The app's look, on paper.** Use only the app's tokens and shapes (buttons, cards, inputs, tags as in `docs/01`). No gradients, no glow, no drop shadows, no glassmorphism, no emoji.
9. **Accessibility is not optional.** WCAG 2.2 AA. Every motion has a `prefers-reduced-motion` fallback.
10. **Static first.** No server components that need a runtime. Everything must survive `next build` with `output: 'export'`.
11. **No cookies of our own.** Cloudflare Web Analytics only (cookieless). Never embed Brevo forms or trackers. The legal page promises this.
12. **Legal copy is verbatim.** Render `docs/pages/legal.md` text exactly; don't edit commitments without owner approval.
13. **Do not deploy, push to `main`, change DNS or touch the domain.** Humans deploy.

## Working loop

1. Read the page spec and the relevant docs.
2. Write or update the test first when behavior is testable (form validation, routing, data).
3. Implement. Small commits, one concern each, conventional commit messages (`feat(home): …`).
4. Run `pnpm verify` (lint, typecheck, format, copy check, build, TODO check). All must pass.
5. For visual work: run `pnpm test:e2e` and check screenshots at 390, 820, 1440 widths.
6. Tick the box in `docs/09-implementation-plan.md`.
7. Report: what changed, what was verified, what is still open. Never claim a check you did not run.

## When stuck

- Same approach failed twice → stop, write down the cause, try a different approach.
- Spec contradicts itself → follow the more specific file (page spec > design system > this file's defaults), note it in `docs/10-open-decisions.md`.
- Missing content → placeholder + open decision. Keep building.

## Out of scope (v1)

Pages beyond Home, Contact, Legal and 404 (How it works, Genres and FAQ live as Home sections), backend beyond the two form functions, blog, pricing, accounts/login, app download links, localization, CMS, dark mode.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
