# Page — Contact `/contact`

## SEO
- Title: `Contact — Lorebrary` · Description: `Questions, press, or just want to talk books? Write to the Lorebrary team.`

## Layout
`SiteHeader` (active: Contact) → main → `SiteFooter`. Main: max 1200px, two columns (wrap on mobile), gap 56/96px.

**Left column**
- Eyebrow `Contact`
- H1 `Say hello.` (Cormorant, `clamp(52px,5.6vw,92px)`)
- Lead: `Questions, press, or just want to talk books? We read everything, and we write back.`
- Sign-off with hairline above: *`The Lorebrary team`* (Cormorant italic 26px).
- **Do not show any email address, name or location on this page.**

**Right column — form**
- H2 `Write to us`
- Fields (bottom-rule inputs, `#f3eee4` fill): `Name` (optional, `autocomplete="name"`), `Email` (required), `Message` (required, textarea 6 rows, resizable).
- Honeypot field `company` (hidden, `tabindex=-1`).
- Ink button `Send message` + note: `We use your details only to reply. Privacy policy.` (link → `/legal#privacy`).

## States
| State | UI |
|---|---|
| Invalid email | `That email doesn't look right.` under field |
| Empty message | `Write a few words first.` under field |
| Sending | Button `Sending…`, disabled |
| Success | Form replaced by ink splat, H2 `Thank you.`, `Your message is on its way. We'll write back soon.`, text button `Send another` |
| Server error | `Something went wrong on our side. Try again in a moment.` Keep all typed text |

## Backend
POST `/api/contact` → Cloudflare Pages Function → sends the message by Brevo transactional email to the operator inbox (`CONTACT_TO` env var), with `Reply-To` = sender. Store nothing else. Contract in `02-tech-stack.md`.

## Acceptance
- [x] Works with keyboard only; errors linked via `aria-describedby`.
- [x] Honeypot submissions return success silently and send nothing.
- [x] No address or personal email visible anywhere in the page HTML.
