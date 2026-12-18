# 04 — Components

Small set. Server Components by default; `'use client'` only where marked. Tailwind classes only. Visual reference: the design canvas (component artboards "Header" and "Footer").

## Layout

| Component | Notes |
|---|---|
| `SkipLink` | First focusable element; visible on focus. On every page |
| `SiteHeader` | Every page, sticky bar (D-17). Wordmark → `/`; links How it works, Genres, FAQ, Contact (current = 2px ink underline, `aria-current` page or location); `InkButton` "Join the waitlist" → `/#waitlist` (plain `<a>` so it focuses the hero field on Home). Phones: links in a non-sticky second row |
| `SiteFooter` | Every page. `© {year} Lorebrary · Reading is the game.` + Home, Contact, Legal & privacy |
| `Section` | Home section: `Rule`, eyebrow with splat and specks, H2 that ink-bleeds in, optional lead, `center` option |
| `ActiveSection` (client) | Scroll-spy: marks links in navs with `data-spy` with `aria-current="location"`. Renders nothing |
| `Prose` | Typography for `content/legal.md`: H2 IM Fell English 40px with a `rule` line above, H3 IM Fell English 21px, body EB Garamond 18px/1.65 `ink-2` |
| `Wordmark` | App crest (`/art/crest-96.webp`, decorative) + "Lore**brary**" in IM Fell English, links home |

## Ink

| Component | Notes |
|---|---|
| `InkSplat` | Hand-authored SVG splat (path in `components/ink/splat.ts`, same as the canvas). Decorative → `aria-hidden` |
| `InkButton` | `<a>` or `<button>` in the app's LbButton shape (docs/01 §9): 1.5px ink border, 12px radius, 0.97 press scale. `variant` `primary` (ink fill, default) / `secondary` (card fill). Sizes `sm` (header, 44px) / `md` (forms, 48px). Focus ring 2px ink, offset 3px |
| `InklingsPath` (client) | How it works diagram, playable: faint talents whose parent is inked are `role="button"` (click, Enter, Space) and ink in; "Start over" resets; live count for screen readers. `role="group"` with a label. Load animation held until it scrolls into view |
| `Art` | Plain `<img>` for app art and screenshots (docs/07), lazy by default, `alt=""` when decorative. Not `next/image`: it always adds an inline `style`, which the CSP blocks |
| `Rule` | Hand-drawn SVG divider that draws in once (docs/01 §8) |
| `InkReveal` (client) | The one IntersectionObserver behind `[data-reveal="fade" \| "ink" \| "draw"]` |

## Motion (`components/motion/`, D-21)

| Component | Notes |
|---|---|
| `load.ts` | `loadMotion()` (one lazy `import("motion")`) and `reducedMotion()` |
| `InkHover` (client, layout) | Sets `--ink-x/--ink-y` on `[data-ink-hover]` from mouse enter/leave; CSS spreads `.ink-layer`. Renders nothing |
| `Splash` (server markup, Home) | Launch splash (D-22): paper stage (drop, pool, crest, specks, pen-written wordmark from `wordmark.ts`), Skip button, flood SVG with a splat-hole mask. CSS plays it; the head script in `app/layout.tsx` runs its states. Hero parts marked `data-enter` enter after it |
| `LibraryGrows` (client) | The whole `#grand-library` section; `scroll()` crossfades `.lib-level`s and sets `data-level` (1–10) |
| `StagesRise` (client, Genres) | `scroll()` draws each `[data-stage]` bottom-up, sets `data-built` on its numeral |
| `PageBook` (client) | "Inside the app" book: `pages` (caption, note, shot node), Previous/Next, arrows, swipe, live "Screen n of 5" |

## Home-only helpers (`app/page.tsx`)

| Helper | Notes |
|---|---|
| `Shot` | One app screenshot from `public/screens/` (540×1175) in a 1.5px ink frame with 28px corners; `eager` for the hero's first shot. Alt text from `content/home.ts → screens` |
| `card` utility | `app/globals.css`: the app's LbCard (card fill, 1px `rule` border, 14px radius) |

## Forms (`'use client'`)

| Component | Notes |
|---|---|
| `TextField` | App LbInput look: label above, `card` fill, 1.5px `ink-3` border, 12px radius, 48px tall; focus border `ink`, error border `warn`, error text below linked by `aria-describedby`. Supports `as="textarea"` |
| `WaitlistForm` | Home only. Email + "Notify me". States per `pages/home.md`. Handles `?confirmed=1` message |
| `ContactForm` | Name, Email, Message + honeypot. States per `pages/contact.md` |

Shared validation in `lib/validate.ts` (unit-tested, also imported by the Pages Functions).

## Rules
- No copy hard-coded in components that also lives in a page spec — read from `content/` or props.
- Every interactive element: keyboard path, visible focus, accessible name.
- Motion per docs/01 §8 (D-17, D-18, D-21): Motion (vanilla API) only in `components/motion/`; button press scale 0.97 and ink hover (`.ink-layer`); `InkReveal` (client, in the layout) fades text and inks splats in once on entering the viewport; `Rule` draws itself; the `InklingsPath` inks in its learned path; FAQ plus turns and the answer fades (200ms). Hidden-before-reveal only applies when `<html data-js>` is set and motion is allowed; under reduced motion everything is instant.
- No inline `style` attributes: the CSP has `style-src 'self'`. Use classes (Tailwind arbitrary values are fine).
