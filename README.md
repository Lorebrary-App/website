# lorebrary.app

Public website for Lorebrary, a reading app for iPhone in development. Frontend only: a scrolling landing page (Home), Contact, Legal & privacy and a 404.

Next.js 16 (App Router, static export to `out/`) + Tailwind CSS v4 + TypeScript, for Cloudflare Pages. The waitlist and contact forms post to endpoints set at build time (`NEXT_PUBLIC_WAITLIST_ENDPOINT`, `NEXT_PUBLIC_CONTACT_ENDPOINT`); until then they say they open soon.

- Rules: [AGENTS.md](AGENTS.md) · spec: [docs/](docs/) · open questions: [docs/10-open-decisions.md](docs/10-open-decisions.md)
- Deploying: [RELEASE.md](RELEASE.md)

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export to out/
pnpm start        # serve out/ (npx serve)
pnpm verify       # lint, typecheck, format, copy check, build, TODO check
pnpm test:e2e     # Playwright smoke tests
```
