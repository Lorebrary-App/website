# lorebrary.app

Public website for Lorebrary, a reading app for iPhone and Android in development. A scrolling landing page (Home), Contact, Legal & privacy and a 404.

Next.js 16 (App Router, static export to `out/`) + Tailwind CSS v4 + TypeScript, for Cloudflare Pages. The waitlist and contact forms post to two Cloudflare Pages Functions (`functions/api/`) that call Brevo; without `BREVO_API_KEY` they use a mock adapter.

- Rules: [AGENTS.md](AGENTS.md) · spec: [docs/](docs/) · open questions: [docs/10-open-decisions.md](docs/10-open-decisions.md)
- Deploying: [RELEASE.md](RELEASE.md)

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export to out/
pnpm start        # out/ + functions on http://localhost:8788 (wrangler, mock Brevo)
pnpm test         # Vitest: functions and validation
pnpm verify       # lint, typecheck, format, unit tests, copy check, build, TODO check
pnpm test:e2e     # Playwright
```
