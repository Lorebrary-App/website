# 03 — Sitemap and Navigation

Three pages plus a 404. Nothing else is in scope.

Visual reference (source of truth for layout): Lorebrary website design canvas — https://claude.ai/artifact/U7rhfnpvQVzWUrD824KMeq (page "Website"). The "Parked drafts" page there is **out of scope**.

| Route | Page | Spec | Purpose |
|---|---|---|---|
| `/` | Home | `pages/home.md` | One screen, no scroll. Pitch + waitlist email |
| `/contact` | Contact | `pages/contact.md` | Contact form |
| `/legal` | Legal & privacy | `pages/legal.md` | Operator, privacy policy, cookies, terms |
| 404 | Not found | `pages/not-found.md` | Way back home |

Preserved, not built here: **`/prototype`** (current web reader prototype). Must not break — see D-01.

## Navigation

**Home** has its own minimal chrome (no shared header/footer):
- Top: wordmark (left), "A reading app for iPhone · In development" (right).
- Bottom: "© 2026 Lorebrary" (left), links Contact · Legal & privacy (right).

**Contact and Legal** use the shared components:
- `SiteHeader`: wordmark → `/`; links Contact, Legal & privacy (active = 2px ink underline); ink button "Join the waitlist" → `/` (focuses the email field via `/#waitlist`).
- `SiteFooter`: "© 2026 Lorebrary · Reading is the game." + links Home, Contact, Legal & privacy.

Header is not sticky. On phones the nav links wrap under the wordmark (no hamburger needed — only 3 items).

## URL rules

Lowercase, no trailing slash. Section anchors on `/legal`: `#operator`, `#privacy`, `#cookies`, `#terms`.
