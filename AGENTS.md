# AGENTS.md — instructions for AI coding agents

## Scope
A static, three-language personal website (kk, ru, en). Single page with anchored
sections plus `404.html`. No backend, no login, no database, no analytics.

## Hard rules
- Keep it dependency-free: HTML, CSS, vanilla JS. Do not add npm packages or frameworks.
- All visible text lives in `js/content.js`. Never hard-code copy in `index.html` or `app.js`
  (except brand name and the English fallback text inside `data-i18n` elements).
- Every change to content must be made in **all three** languages with identical keys
  and list lengths.
- Truthful content only. Do not invent achievements, numbers, employers or courses.
- Never publish: phone number, home address, grades/GPA, documents, private photos.
- No inline `<script>` or `style=""` attributes: the CSP in `vercel.json` blocks them.
- External links: `target="_blank" rel="noopener noreferrer"`.
- Respect `prefers-reduced-motion`; keep visible focus styles; touch targets ≥ 36 px.

## Commands
- Serve: `python3 -m http.server 8765`
- Test: `node --test tests/`
- Deploy: `vercel --prod`

## Files
`js/app.js` — i18n + rendering (exposes `window.RK`, fires `rk:lang`). `js/fx.js` — globe, mini-game, tilt, theme, terminal.

## Conventions
- CSS: design tokens in `:root`, BEM-ish flat class names, mobile breakpoints 1080/900/640 px.
- JS: one IIFE in `app.js`, ES5-compatible syntax, globals only `window.CONTENT` and `window.RK`.
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`).

## Acceptance criteria
See `docs/01_requirements.md` (AC-01 … AC-12). A change is done when
`node --test tests/` passes and the affected AC still holds in all three languages
on a 390 px and a 1440 px viewport.
