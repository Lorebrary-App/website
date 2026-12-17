# 04 — Components

Small set. Server Components by default; `'use client'` only where marked. Tailwind classes only. Visual reference: the design canvas (component artboards "Header" and "Footer").

## Layout

| Component | Notes |
|---|---|
| `SkipLink` | First focusable element; visible on focus. On every page |
| `SiteHeader` | Every page, sticky bar (D-17). Wordmark → `/`; links How it works, Genres, FAQ, Contact (current = 2px ink underline, `aria-current` page or location); `InkButton` "Join the waitlist" → `/#waitlist` (plain `<a>` so it focuses the hero field on Home). Phones: links in a non-sticky second row |
| `SiteFooter` | Every page. `© {year} Lorebrary · Reading is the game.` + Home, Contact, Legal & privacy |
| `Section` | Home section: `Rule`, eyebrow with splat, H2, optional lead |
| `ActiveSection` (client) | Scroll-spy: marks links in navs with `data-spy` with `aria-current="location"`. Renders nothing |
| `Prose` | Typography for `content/legal.md`: H2 Cormorant 40px with hairline above, H3 21px Crimson 500, body 18px/1.65 `#57564a` |

## Ink

| Component | Notes |
|---|---|
| `InkSplat` | Hand-authored SVG splat (path in `components/ink/splat.ts`, same as the canvas). Decorative → `aria-hidden` |
| `InkButton` | `<a>` or `<button>`. Text in paper colour over an SVG ink shape (`preserveAspectRatio="none"`, irregular edge). Min 44px tall. Focus ring 2px ink, offset 3px. Sizes `sm` (header) / `md` (forms) |

| `InklingsPath` | Hero diagram (D-10 interim): a talent path built from the one canvas splat. Learned = ink, unlearned = graphite outline. `role="img"` with a label |
| `StageMark` | One building stage as a splat filling with ink from the bottom (Idea = outline, Masterwork = solid) |
| `Rule` | Hand-drawn SVG divider that draws in once (docs/01 §8) |
| `InkReveal` (client) | The one IntersectionObserver behind `[data-reveal="fade" \| "ink" \| "draw"]` |

## Forms (`'use client'`)

| Component | Notes |
|---|---|
| `TextField` | Label above, bottom-rule input, `#f3eee4` fill, 48–52px tall, error text below linked by `aria-describedby`, error state = 2px `#7d4f52` rule. Supports `as="textarea"` |
| `WaitlistForm` | Home only. Email + "Notify me". States per `pages/home.md`. Handles `?confirmed=1` message |
| `ContactForm` | Name, Email, Message + honeypot. States per `pages/contact.md` |

Shared validation in `lib/validate.ts` (unit-tested, also imported by the Pages Functions).

## Rules
- No copy hard-coded in components that also lives in a page spec — read from `content/` or props.
- Every interactive element: keyboard path, visible focus, accessible name.
- No animation library. Motion per docs/01 §7 (D-17): ink button hover bleed (120ms); `InkReveal` (client, in the layout) fades text and inks splats in once on entering the viewport; `Rule` draws itself; the hero `InklingsPath` inks in its learned path on load; FAQ plus turns and the answer fades (200ms). Hidden-before-reveal only applies when `<html data-js>` is set and motion is allowed; under reduced motion everything is instant.
- No inline `style` attributes: the CSP has `style-src 'self'`. Use classes (Tailwind arbitrary values are fine).
