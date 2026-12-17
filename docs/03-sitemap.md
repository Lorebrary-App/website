# 03 — Sitemap and Navigation

Home (a scrolling landing page), Contact, Legal & privacy, plus a 404 (D-15, 2026-12-17). Nothing else is in scope.

Visual reference (source of truth for layout): Lorebrary website design canvas — https://claude.ai/artifact/U7rhfnpvQVzWUrD824KMeq (page "Website"). The "Parked drafts" page there is **out of scope**.

| Route | Page | Spec | Purpose |
|---|---|---|---|
| `/` | Home | `pages/home.md` | Scrolling landing: hero + waitlist, why, features, how it works, genres, who it's for, FAQ, closing waitlist |
| `/contact` | Contact | `pages/contact.md` | Contact form |
| `/legal` | Legal & privacy | `pages/legal.md` | Operator, privacy policy, cookies, terms |
| 404 | Not found | `pages/not-found.md` | Way back home |

Preserved, not built here: **`/prototype`** (current web reader prototype). Must not break — see D-01.

## Navigation

Every page uses the shared components:
- `SiteHeader`: wordmark → `/`; links How it works (`/#how-it-works`), Genres (`/#genres`), FAQ (`/#faq`), Contact (`/contact`; active = 2px ink underline); ink button "Join the waitlist" → `/#waitlist` (focuses the hero email field).
- `SiteFooter`: "© 2026 Lorebrary · Reading is the game." + links Home, Contact, Legal & privacy.

The header bar is **sticky** (owner 2026-12-17, D-17): paper fill + hairline, no shadow or blur. On phones the sticky bar holds only the wordmark and the button; the links sit in a second row that scrolls away (no menu button). The link of the Home section being read gets `aria-current="location"` (`ActiveSection`); Legal's "On this page" list does the same.

## URL rules

Lowercase, no trailing slash. Section anchors on `/`: `#why`, `#features`, `#how-it-works`, `#genres`, `#for`, `#faq`, `#waitlist`. On `/legal`: `#operator`, `#privacy`, `#cookies`, `#terms`.
