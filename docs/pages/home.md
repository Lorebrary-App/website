# Page — Home `/`

## Goal
One screen. No scrolling on desktop or tablet. A visitor gets the idea and leaves an email.

## SEO
- Title: `Lorebrary — Every word you read builds a world`
- Description: `A reading app for iPhone, in development. Your reading grows a hand-drawn library-city. Join the waitlist.`
- OG image: frontispiece on paper + wordmark, 1200×630.

## Layout
Root: `height: 100svh` (fallback `100vh`), `min-height: 620px`, CSS grid rows `auto / 1fr / auto`, `overflow: hidden` at ≥ 768px wide. Paper background `#f7f4eb`. Hairline frame inset 14px (`rgba(160,155,135,0.22)`).

1. **Top row** — wordmark "Lore**brary**" (Cormorant Garamond, `brary` in `#746e5d`), right: eyebrow `A reading app for iPhone · In development` (13px, uppercase, tracking .12em, `#646451`).
2. **Middle** — two columns (text ~40%, art ~60%), vertically centred.
   - H1 (Cormorant, `clamp(46px, min(6vw, 10.5vh), 120px)`, line-height .96, tracking -0.045em), three lines:
     `Every word` / `you read` / *`builds a world.`* (italic, `#57564a`)
   - Lead (`clamp(18px,1.3vw,22px)`, `#57564a`, max 20em): `Lorebrary turns your reading into a hand-drawn library-city. Every genre grows its own building, and every book you finish leaves its mark.`
   - **Waitlist form** (`id="waitlist"`): label `Join the waitlist`, email input (bottom rule, `#f3eee4` fill, 48px), ink button `Notify me`. Note under it: `We only email you about the launch. No spam.`
   - Art: frontispiece (book with city rising from it), `object-fit: contain`, max height fills the middle row, `mix-blend-mode: multiply`. Caption (14px italic): `Every library-city begins with a single book.`
3. **Bottom row** — `© 2026 Lorebrary` · links `Contact`, `Legal & privacy`.

### Small screens (< 768px)
Columns stack: text + form first, art below. Page may scroll on phones (acceptable); keep H1 + form visible without scrolling at 390×844.

## Form behaviour
- Validate on submit: `That email doesn't look right.` (replaces the note, colour `#7d4f52`, input rule 2px same colour, `aria-invalid`, focus back to input).
- Submitting: button `Joining…`, disabled.
- Success: form replaced by ink splat + `Almost there. Check your inbox to confirm your email.` (double opt-in — see legal page). `role="status"`.
- Error from API: `Something went wrong on our side. Try again in a moment.` Keep typed email.
- POST `/api/waitlist` (contract in `02-tech-stack.md`).

## Acceptance
- [x] No vertical scroll at 1440×900, 1280×720, 1024×768, 820×1180.
- [x] H1 + email field + button visible without scroll at 390×844.
- [ ] LCP < 2.0s mobile; frontispiece is `priority`.
- [x] Keyboard: Tab order wordmark → email → button → Contact → Legal; visible focus.
