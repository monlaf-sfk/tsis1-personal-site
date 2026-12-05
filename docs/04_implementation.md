# T4 — Vibe-coded implementation

**Tool:** Claude Code (CLI agent), model Claude Opus 5.5. **Date:** 05.12.2026.

## Initial prompt and first usable output
The exact initial prompt and the first full response are in `03_AI_Evidence.pdf`, exchange 1.
The agent received the TSIS brief (PDF) and the author's CV (PDF), asked four clarifying questions
(school, hobbies, hosting, documentation) and then produced the first usable version:
`index.html`, `js/content.js`, `js/app.js`, `css/style.css`, `404.html`, `tests/i18n.test.mjs`.

## Implementation
- **Semantic HTML:** landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`,
  headings per section, lists for repeated items, skip link.
- **Maintainable CSS:** design tokens in `:root` (light) and `[data-theme="dark"]`, flat class
  names, three breakpoints (1240/900/640 px), `prefers-reduced-motion` support.
- **JavaScript:** `app.js` (i18n engine, rendering, menu, reveal), `fx.js` (3D globe on canvas,
  mini-game, card tilt, theme, terminal). No frameworks, no npm packages.
- **Content separated from presentation:** every visible string is in `js/content.js`, one object
  per language with identical keys.

## Repository
https://github.com/monlaf-sfk/tsis1-personal-site — meaningful Conventional Commits, tags
`v1.0.0` … `v1.2.2`, `README.md` and `AGENTS.md` (scope, commands, conventions, acceptance criteria).

## Inspection of generated files
- Removed: GPA from CV content (grades forbidden), footer source link while the repo was private,
  unused `ui.copied` key, unused pipeline-diagram CSS after it was replaced by the mini-game.
- Checked: no placeholder text (test T-03), no fabricated claims (every number traced to the CV),
  no secrets (history scanned before the repository was made public), no dependencies to audit.
