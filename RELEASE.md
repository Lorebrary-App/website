# RELEASE.md — deploying lorebrary.app

For the human who deploys. Agents never deploy, push to `main`, run `wrangler deploy` or touch DNS.

The site is a static Next.js export (`out/`) plus two Cloudflare Pages Functions:

| Path | Does | Needs |
|---|---|---|
| `POST /api/waitlist` | Brevo double opt-in (`/v3/contacts/doubleOptinConfirmation`), redirect back to `https://www.lorebrary.app/?confirmed=1` | `BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_DOI_TEMPLATE_ID` |
| `POST /api/contact` | Brevo transactional e-mail (`/v3/smtp/email`) to `CONTACT_TO`, Reply-To = sender | `BREVO_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` |

Without `BREVO_API_KEY` both functions use a **mock adapter**: they answer success and send nothing (log line `mock adapter`). That's what local dev and the e2e tests use.

## 0. Release blockers (decide first)

See `docs/10-open-decisions.md`.

- [ ] **D-01 `/prototype`** – deploying this site to the existing Pages project removes the current web reader at `/prototype`. Move it to its own host first, then uncomment the two lines in `public/_redirects`.
- [ ] **D-02 operator e-mail** – `content/site.ts → operatorEmail` is shown on `/legal`. Make sure it and `CONTACT_TO` are the addresses you want public / in use. If you change the address, update the "Last updated" date in `content/legal.md` **and** `docs/pages/legal.md` (the test compares them).
- [ ] **D-07 JS budget** – about 162 KB of JS against a 110 KB target; accept it or ask for a slimmer build. Lighthouse CI was removed (D-15), so check by hand (section 5).
- [ ] **D-10 hero art** – Home shows a neutral placeholder. When hand-made art exists, replace `ArtPlaceholder` in `app/page.tsx` with it (the image export script was removed in D-15).
- [ ] Everything else in `docs/10-open-decisions.md` marked `proposed` – accept or change.

## 1. Accounts (both: two-factor authentication on — the legal page promises it)

- [ ] Brevo account, 2FA on.
- [ ] Cloudflare account, 2FA on.

## 2. Brevo

1. **Sender** – Senders, Domains & Dedicated IPs → add and verify the address you'll send contact mail from (best: authenticate the `lorebrary.app` domain with DKIM/DMARC). This is `CONTACT_FROM`.
2. **List** – Contacts → Lists → create "Lorebrary waitlist". Its numeric ID is `BREVO_LIST_ID`.
3. **Double opt-in template** – Campaigns/Templates → new template, using Brevo's double opt-in (DOI) template type. It must contain the confirmation link `{{ params.DOIurl }}` and an unsubscribe link. Copy suggestion (owner to approve): subject "Confirm your place on the Lorebrary waitlist". Activate it; its numeric ID is `BREVO_DOI_TEMPLATE_ID`. The redirect after confirming is set in code (`lib/api.ts`), not in the template.
4. **Unsubscribe in every e-mail** – keep Brevo's unsubscribe footer on every campaign (the legal page promises it).
5. **30-day cleanup of unconfirmed sign-ups (D-05)** – the legal page promises it. After a test sign-up you don't confirm, check whether the address shows up anywhere in Contacts. If Brevo keeps unconfirmed contacts, add a monthly automation or a manual calendar task that deletes unconfirmed contacts older than 30 days. Record the answer in D-05.
6. **API key** – SMTP & API → API keys → create one named "lorebrary.app Pages". This is `BREVO_API_KEY`. Store it only as an encrypted Cloudflare secret (step 3). Never commit it.
7. Brevo has no sandbox keys. To test with a real key without touching the real list, create a second list ("waitlist test") and use its ID in the **Preview** environment.

## 3. Cloudflare Pages

Use the existing `lorebrary.app` Pages project (after D-01) or a new one connected to `Lorebrary-App/website`.

**Build settings**

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `pnpm build` |
| Build output directory | `out` |
| Root directory | `/` |
| Build env `NODE_VERSION` | `24` |
| Build env `PNPM_VERSION` | `11.23.0` (matches `packageManager` in `package.json`; check the build log shows it) |

Pages builds `functions/` automatically.

**Environment variables** (Settings → Variables and Secrets; set for **Production** and **Preview** separately)

| Name | Type | Production | Preview |
|---|---|---|---|
| `BREVO_API_KEY` | Secret | real key | real key, or leave unset to use the mock adapter |
| `BREVO_LIST_ID` | Text | waitlist list ID | test list ID |
| `BREVO_DOI_TEMPLATE_ID` | Text | DOI template ID | same |
| `CONTACT_TO` | Text | operator inbox | your own inbox |
| `CONTACT_FROM` | Text | verified Brevo sender | same |
| `CF_BEACON_TOKEN` | Text (build time) | Web Analytics site token | same, or unset |

`CF_BEACON_TOKEN` is read at **build** time; change it → redeploy.

**Web Analytics** – Analytics & Logs → Web Analytics → add `lorebrary.app` → copy the token from the JS snippet into `CF_BEACON_TOKEN`. **Don't** also turn on automatic injection (double counting, and the CSP only allows the one beacon). No other analytics, pixels or cookie banners (AGENTS.md rule 11).

**Security**
- HTTPS only: SSL/TLS → Edge Certificates → Always Use HTTPS on. HSTS is also sent by `public/_headers`.
- Bot Fight Mode may set `__cf_bm`; that's the only cookie the legal page allows. No other cookie features.
- Recommended: a WAF rate-limiting rule on `/api/*` (e.g. 10 requests / minute / IP → block). The functions' own 5/min limit is per Workers isolate, so it's only a first line of defence.
- Apex → www redirect stays a Cloudflare rule (not in `_redirects`).

## 4. Before every release: local checks

```bash
pnpm install
pnpm verify      # lint, typecheck, format, unit tests, copy check, build, TODO check
pnpm test:e2e    # Chromium 390 + 1440, WebKit 1440: axe, forms, headers, real functions (mock adapter)
```

Try the forms locally exactly as Pages runs them: `pnpm build && pnpm start`, then open http://localhost:8788 (mock adapter unless you put a key in `.dev.vars`, which is git-ignored).

## 5. Deploy a preview

1. Push a branch that is **not** `main` (e.g. `release/v1`) to `Lorebrary-App/website`. Pages builds a preview at `https://<branch>.<project>.pages.dev`.
2. Check the build log: pnpm 11, Node 24, `functions` compiled, no errors.
3. On the preview URL:
   - [ ] `/`, `/contact`, `/legal` load; `/does-not-exist` shows "This page was never written." with HTTP **404** (`curl -I`).
   - [ ] `curl -I <preview>/` shows `content-security-policy`, `strict-transport-security`, `x-content-type-options`, `referrer-policy`, `permissions-policy`, and no `set-cookie`.
   - [ ] Waitlist with a real address (Preview key + test list): confirmation e-mail arrives, has an unsubscribe link, the confirm link lands on `/?confirmed=1` and shows "You're on the list. We'll write when Lorebrary opens."; the contact appears in the test list only after confirming.
   - [ ] Contact form: the e-mail reaches `CONTACT_TO`, subject `Lorebrary contact: <name>`, and Reply goes to the sender.
   - [ ] Browser devtools → Application → Cookies: nothing except possibly `__cf_bm`.
   - [ ] Web Analytics shows the preview visits (only if the token is set for Preview).
   - [ ] Lighthouse (Chrome DevTools, mobile) on `/`: Performance, Accessibility, Best practices and SEO at the doc 06 budgets.
   - [ ] **Real iPhone, Safari**: H1, email field and button visible on first load; header links jump to their sections; both waitlist forms and the FAQ work; VoiceOver reads the form label, note and errors.
   - [ ] `/prototype` behaves as decided in D-01.

## 6. Production

Merging to the production branch (normally `main`; check Settings → Builds) deploys production. After deploy, repeat the section 5 checks on `https://www.lorebrary.app` with the production list (use your own address, then unsubscribe).

## 7. Rollback

Pages → project → Deployments → pick the last good production deployment → **Rollback to this deployment**. It's instant and needs no rebuild. Env var changes are not rolled back: revert them by hand if they caused the problem.
