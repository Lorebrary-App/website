# CLAUDE.md — Lorebrary Website

@AGENTS.md

The import above is the canonical rule set. Everything below is Claude Code–specific.

## Session start

1. Read `docs/09-implementation-plan.md` — find the first unticked task.
2. Read only the docs that task needs (table in AGENTS.md). Don't load all of `docs/` every session.
3. Use plan mode for any task touching more than 3 files. Show the plan, then build.

## Commands

```bash
pnpm dev            # local dev, http://localhost:3000
pnpm lint           # eslint
pnpm typecheck      # tsc --noEmit
pnpm test           # vitest (Pages Functions, validation)
pnpm verify         # lint, typecheck, format, unit tests, copy check, build, TODO check
pnpm test:e2e       # playwright (Chromium 390 + 1440, WebKit 1440) on wrangler pages dev
pnpm build          # next build, static export to /out
pnpm start          # /out + functions via wrangler pages dev, http://localhost:8788 (mock Brevo)
```

## Claude Code habits for this repo

- Use subagents only for wide, read-only searches. Do the building yourself.
- Use TodoWrite for multi-step tasks so progress is visible.
- After visual changes, take Playwright screenshots and look at them before saying "done".
- Keep `docs/` in sync: if you make a decision the docs don't cover, add it to `docs/10-open-decisions.md` (status: proposed) — don't silently decide.
- Art and screenshots come from the app (D-18, `docs/07-assets.md`), plus the owner's AI proof-of-concept art in `public/art/poc/` (D-24). Never generate art yourself; only process the owner's files, and list each one in docs/07.
- Do not run `git push`, `wrangler deploy`, or anything that touches Cloudflare or DNS.

## Definition of done

`docs/08-quality-and-definition-of-done.md`. If a check can't run in this environment, say so plainly in the report.
