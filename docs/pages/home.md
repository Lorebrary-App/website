# Page — Home `/`

Scrolling landing page (D-15, owner 2026-12-17; replaces the earlier one-screen spec). Copy lives in `content/home.ts`; every fact comes from `docs/00-product-brief.md` ("Core concepts (safe to say)", "Who it's for", founder story). The brief's earlier note "Website v1 only uses the one-line pitch on Home" is superseded by D-15.

## SEO
- Title: `Lorebrary — Every word you read builds a world`
- Description: `A reading app for iPhone, in development. Your reading grows a hand-drawn library-city. Join the waitlist.`
- JSON-LD: Organization + WebSite.

## Sections
`SiteHeader` → main → `SiteFooter`. Content max 1200px; sections separated by a hairline, eyebrow with ink splat + H2 (`components/layout/Section.tsx`).

1. **Hero** — eyebrow `A reading app for iPhone · In development`; H1 `Every word` / `you read` / *`builds a world.`*; lead; `WaitlistForm id="waitlist"`; art (`ArtPlaceholder` until hand-made art, D-10) with caption `Every library-city begins with a single book.` Two columns from 768px, stacked on phones.
2. **Why Lorebrary** `#why` — founder story, two paragraphs.
3. **What you get** `#features` — 8 items in a hairline grid: Your books, Knowledge, 16 genre buildings, Inklings, Permanent choices, The Grand Library, Rested Reading, Reader titles.
4. **How it works** `#how-it-works` — 4 numbered steps.
5. **Genres** `#genres` — 16 genre names, each with a splat in its reserved genre ink; the five stages Idea → Structure → Established → Institution → Masterwork.
6. **Who it's for** `#for` — three groups from the brief.
7. **FAQ** `#faq` — native `<details>`; answers only from the brief.
8. **Closing** — `Be there when the first building rises.` + `WaitlistForm id="waitlist-final"`.

## Form behaviour
- Validate on submit: `That email doesn’t look right.` (replaces the note, error rule, `aria-invalid`, focus back).
- No endpoint set (D-16): a valid submit shows `Sign-ups open soon. Please check back shortly.` in the note slot and sends nothing.
- Endpoint set: `Joining…` while sending; success `Almost there. Check your inbox to confirm your email.` (`role="status"`); error `Something went wrong on our side. Try again in a moment.` keeping the email; `?confirmed=1` shows `You’re on the list. We’ll write when Lorebrary opens.`

## Acceptance
- [x] H1, email field and button visible without scrolling at 390×844.
- [x] Header links reach each section; `/#waitlist` focuses the hero email field.
- [x] axe: 0 serious/critical; no horizontal scroll at 320px.
- [ ] LCP < 2.0s mobile with real hero art (D-10).
