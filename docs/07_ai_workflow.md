# T7 — AI workflow and agentic review

**Tool:** Claude Code (CLI agent), model Claude Opus 5.5 (`claude-opus-5-5`).
**Date:** 05.12.2026.
**Context given to the agent:** the full TSIS #01 brief (PDF), the author's CV (PDF),
target hosting (Vercel), GitHub account, and constraints (private repo, no grades,
three languages). The agent also received `AGENTS.md` once it existed.

> For `03_AI_Evidence.pdf`, export the full transcript of this Claude Code session
> (exact prompts and complete responses). The table below summarises each exchange.

## Exchanges
| # | Phase | Prompt (summary) | Output used | Problems found | Changes made | Verified by |
|---|-------|------------------|-------------|----------------|--------------|-------------|
| 1 | Planning | "Build an outstanding personal site from my CV, following this TSIS brief, deploy to Vercel." | Agent extracted requirements from the brief and listed missing facts | CV lacks school, hobbies, courses | Agent asked 4 clarifying questions (school, hobbies, hosting, docs) | Author answers |
| 2 | Implementation | Generate first version: semantic HTML, content file in kk/ru/en, CSS design, JS i18n engine | `index.html`, `js/content.js`, `js/app.js`, `css/style.css` (first usable output) | GPA from CV would be published; school name unknown | GPA excluded; school written generically | Author reading, test T-09 |
| 3 | Testing | Write automated checks for language parity, privacy and HTML basics | `tests/i18n.test.mjs` (10 tests, later 11) | — | — | `node --test` → all pass |
| 4 | Debugging | Screenshots at 1440 px and 390 px | Agent found overflow of the surname and outline artefacts | D-01, D-02 | Font size clamp, solid colour | New screenshots |
| 5 | Refactoring | Add strict CSP headers | `vercel.json` | Inline styles in 404 page conflict with CSP (D-04) | Styles moved to `css/404.css` | `curl -I`, headless DOM dump on live site |
| 6 | Review | Sub-agent reviews all files against requirements, security, WCAG, maintainability, translations | 9 findings | 1 bug, 8 risks | 8 accepted, 1 corrected, 1 rejected (below) | Each finding checked in code; tests 11/11 pass; live re-deploy |

## Agentic code review — findings and decisions
A separate reviewer agent (Claude Code sub-agent, read-only) was asked to review all source files
against `docs/01_requirements.md`, security, WCAG 2.1 AA, maintainability and translation quality.
It returned 9 findings (1 bug, 8 risks). I checked each one in the code before acting.

**Accepted**
1. *Sticky header breaks because `body { overflow-x: hidden }` makes body a scroll container.*
   Verified in CSS; removed the rule (D-06).
2. *Navigation omits About and Interests, violating FR-10; T-07 cannot catch it.* Verified;
   added both links in 3 languages and made T-07 check sections → nav as well (D-07).
3. *Small vermilion text on paper ≈ 3.5:1 contrast (fails 4.5:1).* Recomputed; switched small
   text and hover backgrounds to `--signal-ink` (D-08).
4. *Language persistence overwrites the visitor's choice on first visit / shared links.*
   Verified in `setLang`; storage now written only on button click (D-09).
5. *Mobile menu: focus not moved, background still tabbable.* Added focus + `inert` (D-10).
6. *Hard-coded English `aria-label="Tags"`.* Moved to `ui.tags` in all languages.
7. *Kazakh/Russian wording drift* («көшу», «хат», «документные админ-процессы»). Rephrased (D-11).
8. *Weak tests.* Added T-25 (script per language) and a local `8 7xx` phone pattern.

**Corrected**
9. *Suggestion:* "Ship full default-language markup in HTML for no-JS visitors."
   *Correction:* duplicating all content in HTML would break the single-source design (D-1).
   Instead the `<noscript>` block now gives full contact options (LinkedIn, GitHub, written-out
   email). Unused `ui.copied` key deleted rather than building a copy button.

**Rejected**
10. *Suggestion:* "Move the `ALA` suffix of the clock into `content.js`."
    *Reason:* `ALA` is a fixed time-zone code, identical in all languages, not translatable copy;
    moving it adds three identical keys and no value.
## Context engineering
Instead of a vague "make me a website" prompt, the agent was given: the full brief, the CV,
the list of required sections, privacy constraints, hosting target, the repository map
(README "Structure"), and `AGENTS.md` with hard rules and acceptance criteria.
