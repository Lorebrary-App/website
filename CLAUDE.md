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
pnpm test           # vitest
pnpm test:e2e       # playwright (390 / 820 / 1440)
pnpm build          # next build, static export to /out
pnpm lhci           # lighthouse ci against /out
pnpm assets         # regenerate responsive webp from /art-src (sharp)
```

## Claude Code habits for this repo

- Use subagents only for wide, read-only searches. Do the building yourself.
- Use TodoWrite for multi-step tasks so progress is visible.
- After visual changes, take Playwright screenshots and look at them before saying "done".
- Keep `docs/` in sync: if you make a decision the docs don't cover, add it to `docs/10-open-decisions.md` (status: proposed) — don't silently decide.
- Never edit files under `art-src/` (originals). Exports go to `public/art/`.
- Do not run `git push`, `wrangler deploy`, or anything that touches Cloudflare or DNS.

## Definition of done

`docs/08-quality-and-definition-of-done.md`. If a check can't run in this environment, say so plainly in the report.
