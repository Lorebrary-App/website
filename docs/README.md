# Lorebrary Website — Agent Spec Pack

Everything an AI coding agent (Claude Code, Codex, Cursor, Gemini CLI) needs to build the Lorebrary website at lorebrary.app: **Home (one screen), Contact, Legal & privacy**.

Design canvas (visual reference): https://claude.ai/artifact/U7rhfnpvQVzWUrD824KMeq

Stack: Next.js (App Router) + Tailwind CSS v4 + TypeScript, static export to Cloudflare Pages.

## How to use

1. Create an empty repo/folder, e.g. `lorebrary-web`.
2. Unzip this pack into its root.
3. Copy the frontispiece art into `art-src/` (see `docs/07-assets.md`).
4. Resolve what you can in `docs/10-open-decisions.md` (P0 rows first).
5. Open the folder in your agent and paste the prompt from `META_PROMPT.md`.

## What's inside

```
AGENTS.md                      Canonical rules for all agents
CLAUDE.md                      Claude Code (imports AGENTS.md)
GEMINI.md                      Gemini CLI pointer
.cursor/rules/lorebrary-web.mdc  Cursor pointer
META_PROMPT.md                 The prompt to start the build + continue prompts
docs/
  00-product-brief.md          What Lorebrary is; the only source of facts
  01-design-system.md          Tokens, type, layout, ink language, motion
  02-tech-stack.md             Stack, folders, config, data model, API contract
  03-sitemap.md                Pages, navigation, CTA rules
  04-components.md             Component inventory and props
  05-content-and-copy.md       Voice, hard copy rules, glossary
  06-seo-a11y-performance.md   SEO, WCAG 2.2 AA, budgets
  07-assets.md                 Art sources and export pipeline
  08-quality-and-definition-of-done.md
  09-implementation-plan.md    Phased checklist agents tick off
  10-open-decisions.md         Unknowns with recommended defaults
  pages/                       One spec per page
    home.md  contact.md  legal.md  not-found.md
```

## Precedence when docs disagree

Page spec > design system / copy guide > AGENTS.md defaults. Product facts: product brief only — and the team's master Source of Truth doc wins over the brief.

Pack version: 2026-12-16 v2 (three-page scope).
