# T3 — Software design

## Sitemap
```
/ (index.html, ?lang=kk|ru|en)
├── #top           Home: name, intro, 4 key numbers, CTA
├── #about         01 About
├── #education     02 Education (KBTU, school)
├── #learning      03 Learning portfolio (courses)
├── #work          04 Work (timeline)
├── #projects      05 Projects (grid)
├── #achievements  06 Achievements & extracurricular
├── #interests     07 Interests / hobbies
├── #plans         08 Future plans
└── #contact       09 Contact + #privacy statement
/404.html          three-language not-found page
```

## Low-fidelity wireframes

Desktop (1440 px)
```
┌──────────────────────────────────────────────────────────────┐
│ [RK] ● status · 17:22     Education Learning Work …  [ҚАЗ|РУС|ENG] │
├──────────────────────────────────────────────────────────────┤
│ KICKER                                                       │
│ RASSUL                                                       │
│ KERIMZHANOV.                                                 │
│ Intro paragraph ……………              [See my work] [Contact]   │
│ ──────────────────────────────────────────────────────────── │
│ 2M+ │ $200→$50 │ ~70% │ 4.2→4.6                               │
├══════════════ marquee: tech stack ══════════════════════════┤
│ 01 ABOUT ─────────────────────────────────────────────────── │
│ big paragraph                         | small paragraph       │
│ 02 EDUCATION ─────────────────────────────────────────────── │
│ 2024–2028 | KBTU …                                            │
│ 03 LEARNING  [card][card][card][card][card]                   │
│ 04 WORK      period/role/org        | → bullet points         │
│ 05 PROJECTS  [  ][  ][  ] / [  ][  ][  ]                      │
│ 06 ACHIEVEMENTS | EXTRACURRICULAR                             │
│ 07 INTERESTS [ ][ ][ ][ ][ ]                                  │
│ 08 PLANS 01 … 02 … 03 …                                       │
│ 09 CONTACT  BIG HEADLINE  [Email][LinkedIn][GitHub]  privacy  │
└──────────────────────────────────────────────────────────────┘
```

Mobile (390 px)
```
┌──────────────────────────┐
│ [RK]   [ҚАЗ|РУС|ENG] [≡] │
├──────────────────────────┤
│ KICKER                   │
│ RASSUL                   │
│ KERIMZHANOV.             │
│ intro                    │
│ [See my work] [Contact]  │
│ 2M+      │ $200→$50      │
│ ~70%     │ 4.2→4.6       │
│ 01 ABOUT                 │
│ … single column …        │
│ projects: 1 per row      │
└──────────────────────────┘
 [≡] opens a right-side drawer with all section links; Esc closes it.
```

## UML — sequence diagram (language switching)
Source: `diagrams/sequence-language-switch.mmd`
```mermaid
sequenceDiagram
    actor V as Visitor
    participant B as Browser
    participant A as app.js
    participant C as content.js (window.CONTENT)
    participant S as localStorage
    V->>B: open /?lang=kk
    B->>A: DOMContentLoaded → boot()
    A->>S: getItem("rk-lang")
    A->>A: detectLang - query param, then saved choice, then navigator.language, else en
    A->>C: read CONTENT.kk
    A->>B: set html lang, title, meta, fill data-i18n, render lists
    V->>B: click "РУС"
    B->>A: click handler → setLang("ru", push=true)
    A->>S: setItem("rk-lang", "ru")
    A->>B: history.replaceState with lang=ru, keep section anchor
    A->>C: read CONTENT.ru
    A->>B: re-render text in place, scroll position kept
```

## UML — component diagram
Source: `diagrams/components.mmd`
```mermaid
flowchart TB
    subgraph Vercel["Vercel static hosting (HTTPS, CSP headers)"]
        HTML["index.html<br/>semantic skeleton + data-i18n keys"]
        CSS["css/style.css<br/>design tokens, layout, motion"]
        CONTENT["js/content.js<br/>kk / ru / en content objects"]
        APP["js/app.js<br/>i18n engine · renderer · menu · reveal · clock"]
        FX["js/fx.js<br/>3D globe · mini-game · tilt · theme · terminal"]
        E404["404.html + css/404.css"]
    end
    GF["Google Fonts<br/>(OFL fonts)"]
    LS[("localStorage<br/>rk-lang")]
    TESTS["tests/i18n.test.mjs<br/>node:test"]
    HTML --> CSS
    HTML --> CONTENT
    HTML --> APP
    APP -- reads --> CONTENT
    HTML --> FX
    FX -- rk:lang event / window.RK --> APP
    APP -- writes/reads --> LS
    CSS -- loads --> GF
    TESTS -- validates --> CONTENT
    TESTS -- validates --> HTML
```

## Architecture
- **Type:** static single-page site; no server code, no database.
- **Page/component structure:** `index.html` holds sections with stable IDs; repeated
  items (stats, courses, jobs, projects, achievements, interests, plans) are rendered
  from arrays in `content.js` by small render functions in `app.js` using `textContent`
  (no `innerHTML`, so content can never inject markup).
- **Navigation:** sticky top bar with anchor links; `IntersectionObserver` marks the
  current section with `aria-current`. Below 900 px the nav becomes a drawer.
- **Language switching:** buttons with `aria-pressed`; priority `?lang` → saved choice →
  browser language → English. Switching re-renders in place and updates the URL with
  `replaceState`, so the visitor stays on the same section and can share a localized link.
- **Storage:** only `localStorage["rk-lang"]`. Access wrapped in try/catch so private
  mode or blocked storage degrades gracefully.
- **No-JS fallback:** English text is present in the HTML for static labels; a `<noscript>`
  note offers the LinkedIn contact.

## Design decisions and trade-offs
| # | Decision | Alternatives | Trade-off |
|---|----------|--------------|-----------|
| D-1 | One page + JS i18n from a single content file | Three separate HTML files per language (`/kk/`, `/ru/`) | + one source of structure, instant switching, easy parity tests. − Without JS only English labels; search engines see one language. Acceptable for a personal site. |
| D-2 | Vanilla HTML/CSS/JS, no framework | React/Next.js, Tailwind | + zero dependencies, nothing to audit, fast load, works on any static host (incl. InfinityFree). − Manual DOM code; acceptable at this size (~300 lines). |
| D-3 | No contact form | Form via third-party service | + no visitor data stored, nothing to validate server-side, no spam. − Visitor must use their own mail client or LinkedIn. |
| D-4 | Strict CSP without `unsafe-inline` | Permissive CSP | + blocks injected scripts/styles. − All styles must be in files (404 page refactored). |
| D-6 | Hand-written canvas 3D (perspective projection of a Fibonacci sphere) instead of Three.js | Three.js / WebGL library | + no 600 KB dependency, works under strict CSP, full control; − no lighting/shaders, ~150 lines of math to maintain. |
| D-7 | Terminal is a client-side command parser over `content.js` | No terminal | + memorable for an engineering audience, reuses the same content in 3 languages, keyboard-first; − extra code; output uses `textContent` only, input capped at 120 chars. |
| D-8 | Mini-game instead of an architecture diagram | Pipeline diagram (email → ML filter → LLM → CRM) | Diagram was clear to engineers but not to visitors from Kazakhstan/CIS who do not know such services exist; a game shows the idea in 5 seconds. − more code; game logic is client-only, no data stored. |
| D-5 | Solid colour for the surname instead of outlined text | `-webkit-text-stroke` outline | Outline showed overlapping contours of the variable font; solid colour is cleaner and more legible. |

## Reuse and licenses
No code libraries reused. Fonts from Google Fonts under SIL OFL 1.1. Icons are Unicode glyphs.
