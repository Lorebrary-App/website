# RELEASE.md — deploying lorebrary.app

For the human who deploys. Agents never deploy, push to `main` or touch DNS.

The site is **frontend only** (D-15): a static Next.js export in `out/`, hosted on Cloudflare Pages. There is no backend in this repo.

## 0. Before the first release (decide first)

See `docs/10-open-decisions.md`.

- [ ] **D-16 form service** – choose where the waitlist and contact forms send their data and set the two endpoint variables (section 2). Until then both forms say they open soon and send nothing. The legal page promises Brevo double opt-in, EU storage, an unsubscribe link in every email and deletion of unconfirmed sign-ups after 30 days, so the service must do exactly that, or the legal text must change with your approval. (A working Brevo version of both endpoints, as Cloudflare Pages Functions, is in git history: commit `7c83961`.)
- [ ] **D-01 `/prototype`** – deploying this site to the existing Pages project removes the web reader at `/prototype`. Move it first, then uncomment the lines in `public/_redirects`.
- [ ] **D-02 operator email** – `content/site.ts → operatorEmail` is public on `/legal`. If it changes, also change the "Last updated" date in `content/legal.md` and `docs/pages/legal.md` (the e2e test compares them).
- [ ] **D-10 hero art** – Home shows a neutral placeholder; replace `ArtPlaceholder` in `app/page.tsx` with hand-made art when it exists.
- [ ] Everything else marked `proposed` in `docs/10-open-decisions.md`.

## 1. Accounts

- [ ] Cloudflare account with two-factor authentication (the legal page promises 2FA on accounts holding visitor data; the same goes for the form service).

## 2. Cloudflare Pages

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `pnpm build` |
| Build output directory | `out` |
| Build env `NODE_VERSION` | `24` |
| Build env `PNPM_VERSION` | `11.23.0` (matches `packageManager`; check the build log) |

**Environment variables** (build time; set for Production and Preview):

| Name | What |
|---|---|
| `NEXT_PUBLIC_WAITLIST_ENDPOINT` | URL the waitlist form POSTs `{ email, company }` to (JSON). Unset = "Sign-ups open soon". |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | URL the contact form POSTs `{ name, email, message, company }` to. Unset = "The contact form opens soon". |
| `CF_BEACON_TOKEN` | Cloudflare Web Analytics site token. Unset = no analytics script. |

The endpoints must answer 2xx on success and 400 with `{ "error": "invalid_email" }` or `{ "error": "empty_message" }` for bad input; anything else shows the "Something went wrong" message. `company` is a honeypot: if it's filled, do nothing and answer 2xx. The waitlist double opt-in link should send people back to `https://www.lorebrary.app/?confirmed=1`.

**When you set an endpoint, add its origin to `connect-src` in `public/_headers`**, or the browser will block the request.

**Web Analytics** – Analytics & Logs → Web Analytics → add the site → copy the token into `CF_BEACON_TOKEN`. Don't also enable automatic injection (double counting; the CSP allows only this beacon).

**Security** – SSL/TLS → Always Use HTTPS on. `public/_headers` sends CSP, HSTS and the other security headers. Bot Fight Mode may set `__cf_bm`, the only cookie the legal page allows.

## 3. Local checks before every release

```bash
pnpm install
pnpm verify      # lint, typecheck, format, copy check, build, TODO check
pnpm test:e2e    # Playwright smoke: Chromium 390 + 1440, WebKit 1440, axe on every route
```

Look at the site locally with `pnpm dev` (http://localhost:3000), or the built export with `pnpm build && pnpm start`.

## 4. Preview deploy

1. Push a branch that is **not** the production branch to `Lorebrary-App/website`; Pages builds `https://<branch>.<project>.pages.dev`.
2. On the preview:
   - [ ] `/`, `/contact`, `/legal` load; header links jump to the Home sections; `/does-not-exist` shows the 404 page with HTTP 404 (`curl -I`).
   - [ ] `curl -I` shows `content-security-policy`, `strict-transport-security`, `x-content-type-options` and no `set-cookie`.
   - [ ] Forms: without endpoints they say "opens soon"; with endpoints, a real sign-up gets the confirmation email with an unsubscribe link, the confirm link lands on `/?confirmed=1`, and a contact message reaches the inbox.
   - [ ] Browser devtools: no console errors, no cookies except possibly `__cf_bm`.
   - [ ] Lighthouse (Chrome DevTools, mobile) on `/`: Performance, Accessibility, Best practices and SEO at the doc 06 budgets.
   - [ ] **Real iPhone, Safari**: hero, header wrap, FAQ and forms work; VoiceOver reads form labels and errors.

## 5. Production and rollback

Merging to the production branch (normally `main`; check Settings → Builds) deploys production. To roll back: Pages → Deployments → last good deployment → **Rollback to this deployment**. Env var changes are not rolled back.
