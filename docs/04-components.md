# 04 — Components

Small set. Server Components by default; `'use client'` only where marked. Tailwind classes only. Visual reference: the design canvas (component artboards "Header" and "Footer").

## Layout

| Component | Notes |
|---|---|
| `SkipLink` | First focusable element; visible on focus. On every page |
| `SiteHeader` | Contact + Legal pages only. Wordmark → `/`; links Contact, Legal & privacy (active = 2px ink underline, `aria-current="page"`); `InkButton` "Join the waitlist" → `/#waitlist`. Flex-wrap, no hamburger |
| `SiteFooter` | Contact + Legal pages only. `© {year} Lorebrary · Reading is the game.` + Home, Contact, Legal & privacy |
| `HomeChrome` | Home's own top row (wordmark + eyebrow) and bottom row (© + Contact, Legal). Plus the 14px hairline paper frame |
| `Prose` | Typography for `content/legal.md`: H2 Cormorant 40px with hairline above, H3 21px Crimson 500, body 18px/1.65 `#57564a` |

## Ink

| Component | Notes |
|---|---|
| `InkSplat` | Hand-authored SVG splat (path in `components/ink/splat.ts`, same as the canvas). Decorative → `aria-hidden` |
| `InkButton` | `<a>` or `<button>`. Text in paper colour over an SVG ink shape (`preserveAspectRatio="none"`, irregular edge). Min 44px tall. Focus ring 2px ink, offset 3px. Sizes `sm` (header) / `md` (forms) |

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
- No animation library. The only motion: ink button hover bleed (120ms) and form state fades (≤ 200ms), both off under `prefers-reduced-motion`.
