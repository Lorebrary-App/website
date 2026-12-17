# 01 — Design System

The website uses **the app's design system** (D-18, owner 2026-12-17): engraved sepia on paper. Source of truth is the app
repo `Lorebrary/LorebraryMobile`, `shared/src/commonMain/kotlin/lorebrary/mobile/app/core/designsystem/` (`Theme.kt` for
tokens, `Components.kt` for shapes, `Paper.kt` for the grain) and the prototype export `lorebrary-html/index.html`.
When the app changes a token, change it here and in `app/globals.css`.

The page is **one fixed sheet of warm paper**; ink appears on it and fades. Engraved art, ink splats for Inklings, a
literary serif voice.

## 1. Principles

1. **Paper is fixed; marks change.** Content appears by being *inked onto* the page and leaves by fading. No sliding panels or bouncing cards.
2. **Generous blank paper.** White space is a feature.
3. **The app's own art.** Engraved buildings, talent icons, wax seals, ink splats and real app screens (docs/07).
4. **Literary type leads.** IM Fell English for display, EB Garamond for reading, Caveat only for hand notes.
5. **Quiet confidence.** No exclamation marks, no badges, no emoji.

## 2. Colour tokens

From the app's `LbColors`. Contrast measured against `paper` and `card` (WCAG 2.x).

### Neutrals

| Token | Hex | Use | On paper / card |
|---|---|---|---|
| `paper` | `#ece3cf` | Page background (under the grain) | — |
| `paper-2` | `#e2d6ba` | Pressed / hover fill on secondary buttons | — |
| `paper-3` | `#d9cba9` | Tracks, subtle bands | — |
| `card` | `#f4eedf` | Cards, inputs, tags, secondary buttons | — |
| `ink` | `#24201c` | Headings, body, primary buttons, focus ring | 12.7 / 14.0 |
| `ink-2` | `#5a554d` | Secondary text | 5.8 / 6.4 |
| `ink-3` | `#655d50` | Captions, eyebrows, meta, **input borders** | 5.1 / 5.6 |
| `rule` | `#c8b892` | Card borders, dividers. **Never text.** | decorative |
| `rule-2` | `#a8976e` | Link underlines, disabled dashed borders. **Never text, never an input edge** (2.2:1) | decorative |
| `sepia` | `#6e5119` | Stage numerals, hand notes, K accents | 5.8 / 6.4 |
| `sepia-bg` | `#e6d5a8` | Text selection | — |
| `gilt` | `#94712c` | Decorative gold only (3.5:1: large text at most) | 3.5 / 3.9 |
| `warn` | `#6c2a22` | Form errors | 8.3 / 9.1 |
| `ok` | `#4c6a22` | Success | 4.9 / 5.3 |
| `on-ink` | `#f4eedf` | Text on `ink` | 14.0 |

### Genre inks

From the app's `Genres.kt`. Used for genre names and accents. All ≥ 5.8:1 on paper and card.

| Genre | Token | Hex |
|---|---|---|
| Horror | `ink-horror` | `#5c1515` |
| History | `ink-history` | `#73311a` |
| Fantasy | `ink-fantasy` | `#1d4527` |
| Mythology | `ink-mythology` | `#6a5216` |
| Science Fiction | `ink-science-fiction` | `#0e4544` |
| Mystery | `ink-mystery` | `#26285a` |
| Romance | `ink-romance` | `#6b1f3d` |
| Thriller & Suspense | `ink-thriller-suspense` | `#22374a` |
| Literary & General Fiction | `ink-literary-general-fiction` | `#46352a` |
| Biography & Memoir | `ink-biography-memoir` | `#5a4a5c` |
| Self-Help & Personal Development | `ink-self-help` | `#2f5a4c` |
| Science & Nature | `ink-science-nature` | `#3d4d1a` |
| Philosophy | `ink-philosophy` | `#173a5e` |
| Religion & Spirituality | `ink-religion-spirituality` | `#3f2466` |
| Business & Economics | `ink-business-economics` | `#5e3a1c` |
| True Crime | `ink-true-crime` | `#2e3338` |

### Forbidden

Gradients, glow, neon, pure white `#fff`, pure black `#000`, coloured section backgrounds, drop shadows, blur/glass.

## 3. Typography

All SIL OFL, via `next/font/google` (`display: swap`, latin), self-hosted at build. Same families as the app (`LbFonts`).

| Role | Family | Tailwind |
|---|---|---|
| Display (H1–H3, wordmark, numerals) | **IM Fell English** 400, italic | `font-display` |
| Eyebrows, captions in caps | **IM Fell English SC** 400, mixed case (no `uppercase`) | `font-caps` |
| Body, UI, labels, buttons, H4–H6 | **EB Garamond** variable 400–800, italic | `font-body` |
| Hand notes (sign-offs) | **Caveat** 500, `sepia` | `font-hand` |

### Scale (fluid, `clamp`)

| Token | Size | Line height | Family |
|---|---|---|---|
| `text-display` | `clamp(3.25rem, 2rem + 5vw, 8.5rem)` | 0.96 | Fell |
| `text-h1` | `clamp(2.5rem, 1.8rem + 3vw, 5rem)` | 1.0 | Fell |
| `text-h2` | `clamp(2rem, 1.5rem + 2vw, 3.5rem)` | 1.05 | Fell |
| `text-h3` | `clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)` | 1.2 | Fell |
| `text-lead` | `clamp(1.1875rem, 1.05rem + 0.5vw, 1.5rem)` | 1.5 | Garamond |
| `text-body` | `1.1875rem` (19px) | 1.55 | Garamond |
| `text-small` | `1rem` | 1.5 | Garamond |
| `text-eyebrow` | `1rem`, tracking `0.04em` | 1.3 | Fell SC |
| `text-hand` | `1.375rem` | 1.2 | Caveat |

Display tracking `-0.01em` (the app's). Body never below 16px. Reading measure `max-w-[34em]`.

## 4. Spacing and layout

- Base: Tailwind's 4px scale. Section rhythm `py-24 md:py-32`. Content max width `1200px`.
- Gutters: `px-6 md:px-12 lg:px-16`.
- **Paper frame:** a 1px `rule` rectangle inset 14px around the hero (md and up).
- Test at **390, 820, 1440** minimum.

## 5. Texture

Paper grain = the app's (prototype `.paper`, app `Paper.kt`): a 320px SVG tile of two `feTurbulence` layers (fibres
0.012×0.05 at 5%, grain 0.85 at 7%) as a `data:` URI on `html`, over `paper`. No image request; CSP already allows `data:` images.

## 6. Shapes (app `Components.kt`)

| Token | Radius | Used by |
|---|---|---|
| `rounded-tag` | 4px | Genre tags |
| `rounded-btn-sm` | 10px | Small buttons |
| `rounded-btn` | 12px | Buttons, inputs |
| `rounded-card` / `card` utility | 14px | Cards (`card` = `card` fill + 1px `rule` border + 14px radius) |
| `rounded-pill` | 22px | Chips (not used yet) |

## 7. Ink language

Ink splats stay the brand's gesture, as in the app's Inklings: section markers beside eyebrows, numbered steps, the
`InklingsPath` diagram (learned = ink, unlearned = faint outline). The app's raster ink splats and talent icons are used as art (docs/07).

## 8. Motion

App tokens (`LbMotion`): quick 120ms, page 220ms, settle 600ms, draw 1600ms; easing `--ease-ink` = `cubic-bezier(0.2, 0.8, 0.2, 1)`,
`--ease-pencil` = `cubic-bezier(0.45, 0, 0.2, 1)`.

| Motion | Spec |
|---|---|
| Ink in (default reveal) | Opacity (and scale for splats and specks) once on entering the viewport, 600ms |
| Ink bleed (section heads) | Blur 4px → 0 with opacity, 700–900ms: ink soaking into paper |
| Ink specks | Three app specks per eyebrow pop in after its splat (220–400ms delays) |
| Rule draw | `stroke-dashoffset` on the hand-drawn rule, 1200ms |
| Button hover | Ink spreads from the pointer inside the button (`.ink-layer`, `clip-path: circle()`, 320ms) and soaks back towards where it left; sepia under primary, ink under secondary. Mouse only |
| Button press | Scale 0.97, 120ms (app LbButton) |
| Links | Underline thickens to 2px `ink`, 200ms |

### Showpieces (D-21)

| Showpiece | Spec |
|---|---|
| Hero ink-drop intro | On load (Home, no `#hash`): crest rises, an ink drop falls onto the headline's last line and splashes into a faint splat (13% opacity, stays as a stain), words ink in one by one (blur → sharp, 70ms stagger), lead and form rise 8px, app screens rise 28px. ≤ 1.6s; H1 complete by ~1.2s. The form is never blocked. Held before paint by `html[data-intro="pending"]` with a 3s failsafe |
| Library grows on scroll | `#grand-library`: 320vh track (220vh on phones), sticky frame; the ten Grand Library engravings ink in with scroll, the previous one lingering like pencil under ink; a thin progress rule fills. Engravings are multiplied into the paper (`sepia(.22) brightness(1.07) contrast(1.12)`) |
| Building rises by stage | Genres: each stage engraving is drawn from the ground up (`clip-path` + blur) in turn as the row scrolls up; its numeral inks to sepia with a small pop. Reversible |
| Playable Inklings | Faint talents whose parent is inked are buttons; click, tap, Enter or Space inks them (pop to 115%, three specks, line draws from the parent). "Start over" resets |
| Page-turn gallery | "Inside the app" is an open book: text page, spine, screenshot pages. Next/Previous, arrow keys and swipe turn a page over the spine (`rotateY`, 720ms `--ease-pencil`). No autoplay |

Rules:
- Built with **Motion, vanilla API only** (`animate`, `scroll`, `stagger`; D-21), loaded lazily by `components/motion/load.ts`. Never `motion/react`: its components render `style=""` into the HTML, which the CSP blocks. CSS keyframes/transitions where they suffice (ink hover, Inklings, page turn).
- Initial hidden states live in CSS, gated on `[data-js]` and `prefers-reduced-motion: no-preference`; every showpiece has a static fallback.
- `prefers-reduced-motion: reduce` or no JS → everything appears at once: no intro, no pin (library shows three captioned levels), buildings whole, gallery turns instantly (no JS: a scroll strip).
- No parallax, no scroll-jacking (the library pin scrolls at normal speed), no auto-playing carousels.

## 9. Components — visual rules

Details and props in `04-components.md`.

- **Buttons (app LbButton):** 1.5px `ink` border, 12px radius (10 small), min height 48 (44 small), EB Garamond 600.
  Primary = `ink` fill, `on-ink` text. Secondary = `card` fill, `ink` text. Disabled = dashed `rule-2` border, `ink-3` text.
- **Inputs (app LbInput):** `card` fill, 1.5px border, 12px radius, 48px tall, label above. Border is `ink-3` (the app's
  `rule-2` is too faint for WCAG 1.4.11 on the web); focus = `ink`, invalid = `warn`.
- **Cards (app LbCard):** `card` utility. Used for features, audience groups, the diagram and the closing waitlist.
- **Genre tags (app GenreTag):** 4px radius, `rule` border, `card` fill, the genre's talent icon and its name in its genre ink.
- **Links:** `ink` text, 1px `rule-2` underline offset 3px; hover = 2px `ink` underline.
- **Focus ring:** 2px `ink` outline, 3px offset, on every interactive element. Never removed.
- **Dividers:** hand-drawn SVG `Rule`.
- **Icons:** the few inline hand-drawn SVGs (plus) plus the app's raster talent/feature icons. No icon libraries.

## 10. Imagery

- Only the app's own art and real app screenshots (D-18). See docs/07 for the files.
- App screens are shown flat in a thin ink frame with the phone's rounded corners (`Shot` in `app/page.tsx`), never a glossy device mockup.
- Alt text describes what the screen or drawing shows.

## 11. Voice in UI

See `05-content-and-copy.md`. Buttons are verbs, lower drama: "Notify me", "Join the waitlist", "Send message".

## 12. Tailwind v4 implementation

Tokens live in the `@theme` block of `app/globals.css` (colours, radii, type scale, easings) and `@theme inline` (font
variables from `app/layout.tsx`). The default palette, radii and shadows are reset with `--*: initial`, so only the
tokens above exist. The `card` and `link` utilities are `@utility` blocks in the same file.
