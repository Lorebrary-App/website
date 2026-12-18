# Page — Home `/`

Scrolling landing page (D-15, owner 2026-12-17; replaces the earlier one-screen spec). Copy lives in `content/home.ts`; every fact comes from `docs/00-product-brief.md` ("Core concepts (safe to say)", "Who it's for", founder story). The brief's earlier note "Website v1 only uses the one-line pitch on Home" is superseded by D-15.

## SEO
- Title: `Lorebrary — Every word you read builds a world`
- Description: `A reading app for iPhone and Android, in development. Your reading grows a hand-drawn library-city. Join the waitlist.`
- JSON-LD: Organization + WebSite.

## Sections
`SiteHeader` (sticky) → main → `SiteFooter`. Content max 1200px; sections separated by a hand-drawn `Rule`, eyebrow with ink splat + H2 (`components/layout/Section.tsx`), rhythm `py-24 md:py-32`. Sections ink in on scroll (D-17).

1. **Hero** — on the first visit of the session a full-screen launch splash plays first (drop, crown splash, pool, crest, pen-written wordmark, soaking ink flood, blot-hole reveal, ~4.4s; Skip button and Esc; docs/01 §8, D-22), then the hero enters (header slides down, headline lines rise, the city rises out of the book, crest and phone settle); later loads show it at once; the art and phone drift apart on scroll (768px up); app crest (tablet up); eyebrow `A reading app for iPhone and Android · In development`; H1 `Every word` / `you read` / *`builds a world.`*; lead; `WaitlistForm id="waitlist"`; `See how it works` link; the book-city illustration (AI proof of concept, D-24) with the app's World screen standing in front of its lower right (the Inklings screen stays in "Inside the app"). Inside the 14px `rule` paper frame (tablet up). Two columns from 1024px, stacked below.
2. **Why Lorebrary** `#why` — founder story, two paragraphs, plus the pull line `Every word you read becomes something you can watch grow.`, which inks in word by word with scroll (D-23).
3. **What you get** `#features` — 8 cards (app LbCard), each with an app icon (docs/07): Your books, Knowledge, 16 genre buildings, Inklings, Permanent choices, The Grand Library, Rested Reading, Reader titles. Phones: icon beside the text.
3b. **Inside the app** `#inside` — 5 app screens (World, a genre building, Inklings, Grand Library, reader) as a page-turn book: text page (n of 5, caption, one-line note) + screenshot page, Previous/Next, arrows, swipe. Without JS: a captioned scroll-snap strip.
3c. **The Grand Library** `#grand-library` — `Finish books. Watch your library grow.`; the ten Grand Library engravings build up with scroll in a pinned frame (200vh, 150vh on phones), the latest caption under the drawing. Reduced motion / no JS: levels 1, 5, 10 with captions.
4. **How it works** `#how-it-works` — 4 steps, numbers on ink splats, ink trails between them on large screens; below them the playable `InklingsPath` diagram in a card, hint `Tap a faint talent next to an inked one to ink it in.` and a `Start over` link once played.
5. **Genres** `#genres` — 16 genre tags (two columns on phones, four from 1024px), each with one of its talent icons and its name in its genre ink; the five stages Idea → Structure → Established → Institution → Masterwork with numerals I–V and the app's Horror building at each stage (D-19), drawn up stage by stage on scroll. Then the city band (D-24): the city those buildings make, three layers with desktop parallax (docs/01 §8).
6. **Who it's for** `#for` — three groups from the brief.
7. **FAQ** `#faq` — native `<details>`; answers only from the brief.
8. **Closing** `#join` — centred in a card with the app crest: `Be there when the first building rises.` + `WaitlistForm id="waitlist-final"`.

## Form behaviour
- Validate on submit: `That email doesn’t look right.` (replaces the note, error rule, `aria-invalid`, focus back).
- POSTs to `/api/waitlist` (Brevo double opt-in, D-16). `Joining…` while sending; success `Almost there. Check your inbox to confirm your email.` (`role="status"`); error `Something went wrong on our side. Try again in a moment.` keeping the email; `?confirmed=1` shows `You’re on the list. We’ll write when Lorebrary opens.`

## Acceptance
- [x] H1, email field and button visible without scrolling at 390×844.
- [x] Header links reach each section; `/#waitlist` focuses the hero email field.
- [x] axe: 0 serious/critical; no horizontal scroll at 320px.
- [ ] LCP < 2.0s mobile with the hero app screens (D-18).
