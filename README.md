# Rassul Kerimzhanov — personal website

Three-language (Kazakh, Russian, English) personal website built for
**Software Engineering — TSIS #01 "Vibe-Coded Personal Website"** at KBTU.

- **Live:** see `docs/04_Demo.txt`
- **Stack:** plain HTML5, CSS3, vanilla JavaScript. No build step, no runtime dependencies.
- **Hosting:** Vercel (static), security headers in `vercel.json`.

## Structure

```
index.html          page skeleton, semantic sections, data-i18n hooks
404.html            three-language "not found" page
css/style.css       all presentation (design tokens in :root)
css/404.css         styles for the 404 page
js/content.js       ALL text content, one object per language (kk, ru, en)
js/app.js           language switching, rendering, reveal animations, menu
js/fx.js            3D globe (canvas), flow diagram, card tilt, dark theme, ⌘K terminal
assets/favicon.svg  own artwork
tests/              automated checks (node:test, no dependencies)
docs/               requirements, design, UML, tests, AI workflow, reflection
vercel.json         hosting config and security headers
```

## Commands

```bash
# run locally
python3 -m http.server 8765        # open http://localhost:8765/?lang=kk

# automated tests (Node 18+)
node --test tests/

# deploy
vercel --prod
```

## Editing content

Change text only in `js/content.js`. Every language must keep the same keys and
the same number of list items — `tests/i18n.test.mjs` fails otherwise.

## Licenses and third-party items

| Item | Source | License |
|------|--------|---------|
| Unbounded font | Google Fonts | SIL Open Font License 1.1 |
| Golos Text font | Google Fonts | SIL Open Font License 1.1 |
| JetBrains Mono font | Google Fonts | SIL Open Font License 1.1 |
| Favicon, icons (Unicode glyphs), grain texture (inline SVG noise) | own work | — |

No photos of other people, no third-party images, no npm packages.

Source code © 2026 Rassul Kerimzhanov. All rights reserved.
