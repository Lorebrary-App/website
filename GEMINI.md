# GEMINI.md — Lorebrary Website

Read and follow `AGENTS.md` in the repo root. It is the canonical rule set for every agent in this repo.

Gemini CLI notes:
- Start each session with `docs/09-implementation-plan.md` and pick the first unticked task.
- Load only the docs that task needs (index table in `AGENTS.md`).
- Run `pnpm lint && pnpm typecheck && pnpm test && pnpm build` before reporting done.
- Do not deploy, push to `main`, or change DNS.
