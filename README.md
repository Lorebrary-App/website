# lorebrary.app

Public website for Lorebrary, a reading app for iPhone in development: Home (one screen, waitlist), Contact, Legal & privacy, 404.

Next.js 16 (App Router, static export) + Tailwind CSS v4 + TypeScript, on Cloudflare Pages with two Pages Functions (`/api/waitlist`, `/api/contact`) that call Brevo.

- Rules for agents and humans: [AGENTS.md](AGENTS.md)
- Spec: [docs/](docs/) · open questions: [docs/10-open-decisions.md](docs/10-open-decisions.md)
- Deploying: [RELEASE.md](RELEASE.md)

```bash
pnpm install
pnpm dev          # http://localhost:3000 (forms need the Pages runtime: use pnpm start)
pnpm build        # static export to out/
pnpm start        # wrangler pages dev out: static site + functions (mock Brevo without a key)
pnpm verify       # lint, typecheck, format, unit tests, copy check, build, TODO check
pnpm test:e2e     # Playwright: Chromium + WebKit, 4 viewports, reduced motion, axe
pnpm lhci         # Lighthouse budgets
pnpm assets       # art-src/frontispiece.png → public/art (sharp)
pnpm og           # regenerate app/opengraph-image.png (after pnpm build)
```
