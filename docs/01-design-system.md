# 01 — Design System

The site should feel like **one sheet of warm paper** on which graphite drawings and ink appear and fade. Not a web app. Not a mobile game. A private sketchbook.

Two materials only:
- **Graphite** — the world, architecture, structure, body text. Grey, patient, precise.
- **Ink** — the reader's progress, actions, emphasis. Dark, wet, slightly irregular. (In the app, talent paths are drawn as ink splats — "Inklings".)

## 1. Principles

1. **Paper is fixed; marks change.** Content appears by being *drawn* or *inked onto* the page, and leaves by fading. Avoid sliding panels and bouncing cards.
2. **Generous blank paper.** White space is a feature. When in doubt, remove.
3. **Silhouette over colour.** Genres are told apart by architecture first, a muted ink tint second.
4. **Literary type leads.** Serif everywhere. Handwriting only for tiny annotations.
5. **Quiet confidence.** No exclamation marks, no badges, no "🔥 Join now".

## 2. Colour tokens

All contrast ratios measured against `paper` (#f7f4eb) and `paper-2` (#f3eee4).

### Neutrals

| Token | Hex | Use | Contrast on paper / paper-2 |
|---|---|---|---|
| `paper` | `#f7f4eb` | Page background (canonical warm ivory) | — |
| `paper-2` | `#f3eee4` | Alternate section, inputs | — |
| `paper-3` | `#ebe5d6` | Pressed / selected fill, subtle bands | — |
| `ink` | `#16171b` | Primary buttons, strongest emphasis, Grand Library ink | 16.3 / 15.5 |
| `graphite-900` | `#37392f` | Body text, headings | 10.7 / 10.2 |
| `graphite-700` | `#57564a` | Secondary text | 6.7 / 6.4 |
| `graphite-600` | `#646451` | Captions, meta — **minimum for small text** | 5.5 / 5.2 |
| `graphite-500` | `#746e5d` | Large text ≥ 24px only, decorative | 4.6 / 4.4 |
| `graphite-300` | `#a09b87` | Hairlines, construction lines. **Never text.** | 2.5 / 2.4 |

Hairline borders use `graphite-300` at ~22% opacity (`#a09b8738`), as on the current teaser.

### Genre inks (reserved — not used on the v1 website)

Muted, dark, ink-like. Used for: genre ink splats, the 2px underline of an active genre, genre detail page accent. Never as large flat backgrounds. All pass 4.5:1 on `paper-2`, and `paper` text on them passes 4.5:1, so they work for buttons too.

| Genre | Token | Hex |
|---|---|---|
| Horror | `ink-horror` | `#4a3b45` |
| History | `ink-history` | `#6b5a44` |
| Fantasy | `ink-fantasy` | `#4c5a6e` |
| Mythology | `ink-mythology` | `#7a6440` |
| Science Fiction | `ink-science-fiction` | `#3f5f66` |
| Mystery | `ink-mystery` | `#4b4f3a` |
| Romance | `ink-romance` | `#7d4f52` |
| Thriller & Suspense | `ink-thriller-suspense` | `#5a3a3a` |
| Literary & General Fiction | `ink-literary-general-fiction` | `#4f4a5e` |
| Biography & Memoir | `ink-biography-memoir` | `#6a5848` |
| Self-Help & Personal Development | `ink-self-help` | `#5c6b4a` |
| Science & Nature | `ink-science-nature` | `#456650` |
| Philosophy | `ink-philosophy` | `#5a5f6b` |
| Religion & Spirituality | `ink-religion-spirituality` | `#6e6440` |
| Business & Economics | `ink-business-economics` | `#44535e` |
| True Crime | `ink-true-crime` | `#3d3f45` |

Not needed for v1. Kept for future pages.

### Forbidden

Gradients, glow, neon, pure white `#fff`, pure black `#000`, brown "parchment" fills, coloured section backgrounds, drop shadows, blur/glass.

## 3. Typography

| Role | Family | Notes |
|---|---|---|
| Display (H1–H2, wordmark) | **Cormorant Garamond** 400, 400 italic | Tight tracking `-0.045em` on large sizes |
| Body, UI, H3–H6 | **Crimson Pro** 400, 500 (600 for buttons only) | Highly readable |
| Annotation (rare) | {{TODO: handwriting face — see open decisions}} | Max 1–2 uses per page, never essential info |

Load via `next/font/google`, `display: 'swap'`, latin subset, self-hosted by Next.

### Scale (fluid, `clamp`)

| Token | Size | Line height | Family |
|---|---|---|---|
| `text-display` | `clamp(3.25rem, 2rem + 5vw, 8.5rem)` | 0.96 | Cormorant |
| `text-h1` | `clamp(2.5rem, 1.8rem + 3vw, 5rem)` | 1.0 | Cormorant |
| `text-h2` | `clamp(2rem, 1.5rem + 2vw, 3.5rem)` | 1.05 | Cormorant |
| `text-h3` | `clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)` | 1.2 | Crimson Pro 500 |
| `text-lead` | `clamp(1.1875rem, 1.05rem + 0.5vw, 1.5rem)` | 1.5 | Crimson Pro |
| `text-body` | `1.1875rem` (19px) | 1.55 | Crimson Pro |
| `text-small` | `1rem` | 1.5 | Crimson Pro |
| `text-eyebrow` | `0.8125rem`, uppercase, tracking `0.12em` | 1.4 | Crimson Pro 500 |

Body never below 16px. Reading measure: `max-w-[34em]` for prose, `max-w-[18em]` for lead paragraphs next to art.

## 4. Spacing and layout

- Base: Tailwind's 4px scale.
- Section vertical rhythm: `py-24 md:py-32 lg:py-40`.
- Content max width: `1200px`; art may break out to `1600px`.
- Page gutters: `px-6 md:px-12 lg:px-16`, plus `env(safe-area-inset-*)`.
- **Paper frame:** a 1px hairline rectangle inset 14px from the viewport on the hero only (as on the current teaser). Not on every section.
- Grid: 12 columns desktop, 6 tablet, 4 mobile. Art usually spans 7–8 columns, text 4–5.
- Breakpoints (Tailwind defaults): `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`. Test at **390, 820, 1440** minimum.

## 5. Texture

- Optional paper grain: one tiny tileable noise PNG (≤ 6 KB) at 3–5% opacity via `background-image` on `body`. If it costs more than 6 KB or causes banding, drop it.
- Art is multiplied onto the paper (`mix-blend-mode: multiply`) so transparent graphite sits *in* the paper, not on it.

## 6. Ink language (signature element)

Ink splats are the brand's one bold gesture. Build them as a small set of **hand-authored SVG paths** (5–6 variants), never CSS blobs.

| Element | Look |
|---|---|
| Section marker | Small splat (24–40px) beside an eyebrow, genre-tinted when relevant |
| Ink trail | 2–4 tiny specks leading from one splat to the next (decorative, `aria-hidden`) |
| Primary button | Ink-filled shape with an irregular, slightly bled edge; paper-coloured text |
| Active state | Ink "bleeds" a few px wider |
| Learned vs unlearned (illustrations) | Learned = solid ink; unlearned = faint graphite outline. An ink line only joins two learned splats |

## 7. Motion

Inspiration: a diary page where ink surfaces and sinks back into the paper. The page never moves; marks do.

| Motion | Spec |
|---|---|
| **Ink in** (default reveal) | Opacity 0→1 + SVG mask/`clip-path` that grows from an irregular centre. 600–900ms, `cubic-bezier(0.2, 0.7, 0.1, 1)` |
| **Ink out** | Opacity 1→0 with slight blur 0→1px. 400ms |
| **Graphite draw** | `stroke-dashoffset` draw on line art / dividers. 900–1400ms |
| **Stage morph** | Cross-fade between building stages, earlier lines persist (stack images, fade the next stage in) |
| Hover (buttons/links) | Ink bleed 120ms; link underline redraws left→right 200ms |

Rules:
- Trigger reveals once, on entering the viewport (`IntersectionObserver`), threshold ~0.2.
- No parallax, no scroll-jacking, no auto-playing carousels, no infinite loops longer than one cycle.
- `prefers-reduced-motion: reduce` → everything appears instantly (opacity only, ≤ 150ms), no drawing, no morph sequence (show final stage + "show stages" control).
- No animation library in v1. CSS + small hooks. If a sequence truly needs one, propose it in open decisions first.
- Implemented (D-17): `InkReveal`, `Rule`, `InklingsPath`. The header is sticky (owner 2026-12-17): paper fill + hairline, never a shadow or blur.

## 8. Components — visual rules

Details and props in `04-components.md`.

- **Buttons:** Primary = ink splat button. Secondary = text with a hand-drawn underline. No pill shapes, no rounded rectangles, no icons inside unless functional.
- **Links:** `graphite-900`, 1px underline offset 3px; hover redraws underline in `ink`.
- **Inputs:** Bottom rule only (like writing on a line), `paper-2` fill, 48px tall, label above. Focus = rule thickens to 2px `ink`.
- **Focus ring:** 2px `ink` outline, 3px offset, on every interactive element. Never remove.
- **Dividers:** Hand-drawn SVG rule, not `<hr>` default.
- **Lists of things:** Prefer spatial layout on paper (drawings with captions) over boxes. If a container is unavoidable, use a hairline border, square corners.
- **Radius:** `0` everywhere. (Exception: none.)
- **Icons:** ≤ 8 custom inline SVGs (menu, close, arrow-right, external, check, plus). Hand-drawn feel, 1.5px stroke. No icon libraries.

## 9. Imagery

- Only Lorebrary's own graphite art (buildings, Grand Library, frontispiece) and ink splats.
- No photos, no phone mockups with glossy frames. If an app screen is shown, show it flat on the paper with a hairline outline.
- Alt text describes the drawing ("Pencil drawing of a crooked Gothic abbey, the Horror building at its Masterwork stage").

## 10. Voice in UI

See `05-content-and-copy.md`. Buttons are verbs, lower drama: "Notify me", "Join the waitlist", "Send message".

## 11. Tailwind v4 implementation

Tokens live in `app/globals.css`:

```css
@import "tailwindcss";

@theme {
  --color-paper: #f7f4eb;
  --color-paper-2: #f3eee4;
  --color-paper-3: #ebe5d6;
  --color-ink: #16171b;
  --color-graphite-900: #37392f;
  --color-graphite-700: #57564a;
  --color-graphite-600: #646451;
  --color-graphite-500: #746e5d;
  --color-graphite-300: #a09b87;

  --color-ink-horror: #4a3b45;
  /* …one per genre, see table above… */

  --font-display: var(--font-cormorant), Georgia, serif;
  --font-body: var(--font-crimson), Georgia, serif;

  --radius-*: initial; /* no radius tokens */
  --ease-ink: cubic-bezier(0.2, 0.7, 0.1, 1);
}
```

Agents: verify the exact Tailwind v4 `@theme` syntax against the installed version's docs before writing; don't rely on memory.
