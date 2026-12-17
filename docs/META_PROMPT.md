# Prompt: Lorebrary — Website build

- **Model:** Claude Opus 5.5 (`claude-opus-5-5`)
- **Effort:** High
- **Mode:** Plan mode for the first message; after you approve the plan, normal mode with edits auto-accepted
- **Environment:** Claude Code, in a **new, empty** folder/repo for the website (e.g. `lorebrary-web`) — not inside the app repo
- **Session:** start a new session. For later phases, start a fresh session per phase and paste the short "continue" prompt at the bottom

Before you paste: unzip this pack into the empty folder so `AGENTS.md`, `CLAUDE.md` and `docs/` sit at the repo root. Copy the frontispiece art (see `docs/07-assets.md`) into `art-src/`.

Works the same in Codex, Cursor (Agent) and Gemini CLI — they read `AGENTS.md`; Gemini also reads `GEMINI.md`.

---

```text
You are building the public website for Lorebrary, a gamified reading app for iPhone. It has three pages: Home (one screen, no scrolling, waitlist form), Contact (contact form), and Legal & privacy (verbatim legal text), plus a 404. The full specification is in this repository. The visual reference is the design canvas linked in docs/03-sitemap.md.

READ FIRST, IN THIS ORDER
1. AGENTS.md (canonical rules — they override your defaults)
2. docs/00-product-brief.md (the ONLY source of product facts)
3. docs/01-design-system.md
4. docs/02-tech-stack.md
5. docs/03-sitemap.md
6. docs/09-implementation-plan.md
7. docs/pages/home.md, contact.md, legal.md, not-found.md
Read the other docs only when a task needs them.

GOAL
Implement docs/09-implementation-plan.md phase by phase, starting with Phase 0, until Phase 4 is complete. The result is a statically exported Next.js (App Router) + Tailwind CSS v4 + TypeScript site that builds to /out for Cloudflare Pages, plus two Pages Functions (/api/waitlist, /api/contact) that call the Brevo API.

HOW TO WORK
- First, in plan mode: summarise the site in 5 lines, list the phases and tasks you will do, and list any contradictions or gaps you found in the docs. Wait for my approval.
- Check current stable versions and official setup docs for Next.js and Tailwind before scaffolding. Do not rely on remembered setup steps.
- Work one task at a time. For each: read the relevant spec, write tests first where behaviour is testable, implement, run lint/typecheck/test/build, look at Playwright screenshots for visual work, tick the box in docs/09-implementation-plan.md, then report in the format from docs/08-quality-and-definition-of-done.md.
- Commit after each task with a conventional commit message. Do not push.
- Stop and ask me at the end of each phase.

NON-NEGOTIABLES
- Never write the word "pay" in any user-facing text. Bonuses as "+25%". Knowledge increases written with "K".
- No invented product facts, numbers or mechanics. Missing facts → {{TODO: …}} placeholder + a row in docs/10-open-decisions.md. Keep building.
- Render the legal text in docs/pages/legal.md word for word. Every promise in it (double opt-in, no cookies, Brevo, Cloudflare Web Analytics only) must be true in the code.
- Home must not scroll at desktop and tablet sizes. Do not add sections or pages beyond the spec.
- No AI-generated art. Missing art → ArtPlaceholder.
- Paper look: warm ivory paper, graphite, ink. No rounded cards, gradients, glow, shadows, glass, emoji. Radius 0.
- WCAG 2.2 AA. Every animation has a prefers-reduced-motion fallback.
- No dependencies beyond docs/02-tech-stack.md without asking.
- Do not deploy, push to main, run wrangler deploy, or change DNS/domains.
- Never claim a check passed unless you ran it. If something can't be verified here, say so.
- If the same approach fails twice, stop, state the cause, and try a different approach.

DONE MEANS
All Phase 0–4 boxes ticked, every check in docs/08-quality-and-definition-of-done.md "Before a release candidate" either passed or explicitly listed as needing a human, and a RELEASE.md that tells a human how to set up Brevo and Cloudflare and deploy a preview.

Start now with the plan.
```

---

## Continue prompt (new session, later phases)

```text
Continue the Lorebrary website build. Read AGENTS.md, then docs/09-implementation-plan.md, and pick up at the first unticked task. Follow the same working loop and report format. Stop at the end of the current phase and ask me.
```

## Single-page prompt (redo or polish one page)

```text
Rework the {PAGE} page of the Lorebrary website. Read AGENTS.md, docs/01-design-system.md, docs/05-content-and-copy.md and docs/pages/{page}.md. Match the spec's sections and acceptance list exactly. Show me 390/820/1440 screenshots before and after. Don't touch other pages.
```
