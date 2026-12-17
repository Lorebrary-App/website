# 10 — Open Decisions

Agents: when you hit an unknown, add a row (status `proposed`) with your recommended default and keep building. Humans resolve.

| ID | Priority | Question | Recommended default | Status |
|---|---|---|---|---|
| D-01 | P0 | `/prototype` (current web reader) lives on the same Cloudflare Pages project as the teaser. Replacing the site would break it. | Move prototype to `prototype.lorebrary.app`; `_redirects`: `/prototype → https://prototype.lorebrary.app 301` | open |
| D-02 | P1 | Operator email will move from Gmail to a Lorebrary address | Change `content/site.ts → operatorEmail` and `CONTACT_TO` env var; update "Last updated" date on legal page | pending new address |
| D-03 | P1 | EU representative (GDPR Art. 27) for EU sign-ups | Owner accepts small risk pre-launch; revisit at company registration / app launch | accepted for now |
| D-04 | P2 | Legal review by a North Macedonian lawyer | Before app launch | planned |
| D-05 | P2 | Brevo double opt-in expiry — confirm unconfirmed contacts are removed after 30 days | Verify in Brevo; else scheduled cleanup | open |
| D-06 | P2 | Parked pages (How it works, Genres, FAQ, About) — bring back later? | Not in v1 | parked |

## Resolved

| Decision | Date |
|---|---|
| Stack: Next.js + Tailwind CSS v4, static export, Cloudflare Pages | 2026-12-16 |
| Scope: Home (one screen), Contact, Legal & privacy, 404 | 2026-12-16 |
| Operator: Jovan Sarkanjac, private individual, North Macedonia | 2026-12-16 |
| Email/contacts: Brevo, double opt-in | 2026-12-16 |
| Analytics: Cloudflare Web Analytics (cookieless) | 2026-12-16 |
| Contact page shows no email/location, signed "The Lorebrary team" | 2026-12-16 |
| Minimum age 16; retention periods and 2FA as on legal page (Claude's defaults, owner can still change) | 2026-12-16 |
