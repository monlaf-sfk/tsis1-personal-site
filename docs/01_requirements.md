# T1 — Requirements baseline and Agile plan

## Context
- **Target audience:** KBTU teachers and classmates, recruiters and engineering managers,
  potential collaborators in Kazakhstan and abroad.
- **User goals:** quickly understand who Rassul is, what he studies and builds, see evidence
  of skills, and find a safe way to contact him — in their own language.
- **Scope:** one static page with 9 sections (About, Education, Learning, Work, Projects,
  Achievements & activities, Interests, Plans, Contact + Privacy), a 404 page, kk/ru/en.
- **Constraints:** free hosting only, no purchased domain, deadline 06.12.2026,
  individual work, no grades or private identifiers published.
- **Exclusions:** login/authentication, blog, CMS, contact form with server storage,
  analytics, photos of other people.

## Risks
| ID | Risk | Mitigation |
|----|------|-----------|
| R-01 | Machine translation into Kazakh reads unnaturally | Author reviews every kk string; terminology list kept consistent |
| R-02 | AI invents facts (fabricated claims) | Content taken only from author's CV; reviewed line by line |
| R-03 | Oversharing personal data | Privacy classification in `02_content_privacy.md`; automated test T-09 |
| R-04 | Fonts lack Kazakh glyphs (ә, ғ, қ, ң, ө, ұ, ү, һ, і) | Fonts chosen with `cyrillic-ext` subset; visual check on deployed site |
| R-05 | Free hosting outage | Static files, source backed up in git and GitHub (private) |
| R-06 | Deadline pressure | Two short iterations, prioritized backlog |

## Functional requirements
| ID | Requirement |
|----|-------------|
| FR-01 | Home section shows name, short introduction and a visible language selector. |
| FR-02 | Visitor can switch between Kazakh, Russian and English from any section without losing position. |
| FR-03 | The chosen language persists across visits (localStorage) and can be set by `?lang=kk|ru|en`. |
| FR-04 | Education section shows KBTU, major (Information Systems) and previous school. |
| FR-05 | Learning portfolio lists selected completed/current courses with accurate descriptions. |
| FR-06 | Work and Projects sections show experience and evidence of skills; links only where safe. |
| FR-07 | Achievements, extracurricular activities and hobbies are shown. |
| FR-08 | Future study and career plans are shown. |
| FR-09 | Contact section provides email, LinkedIn and GitHub, plus a short privacy statement. |
| FR-10 | Sticky navigation links to every main section; on mobile it collapses into a menu. |
| FR-11 | Unknown URLs show a three-language 404 page with a link back home. |
| FR-12 | Page title, meta description and `<html lang>` update to the selected language. |
| FR-13 | Interactive 3D globe in the hero shows arcs from Almaty to the world; it can be rotated by dragging (mouse and touch). |
| FR-14 | A 30-second mini-game in the Work section ("be the AI agent": cancel unused subscriptions, keep used ones) explains what SubPilot does to visitors who never heard of it. |
| FR-15 | Visitor can toggle a dark theme; choice is saved and follows system preference by default. |
| FR-16 | A keyboard terminal (⌘K / Ctrl+K / "/") lets visitors run commands: help, whoami, projects, contact, goto, lang, theme. |

## Non-functional requirements
| ID | Category | Requirement |
|----|----------|-------------|
| NFR-01 | Responsiveness | Layout works from 320 px to 1920 px wide without horizontal scrolling. |
| NFR-02 | Usability | Any section reachable in ≤ 2 clicks/taps; language switch in 1 tap. |
| NFR-03 | Accessibility | WCAG 2.1 AA basics: skip link, semantic landmarks, one `h1`, visible focus, contrast ≥ 4.5:1, `prefers-reduced-motion` respected, Lighthouse a11y ≥ 95. |
| NFR-04 | Privacy | No cookies, analytics or trackers; no phone, address, grades or documents. |
| NFR-05 | Security | HTTPS only, HSTS, strict Content-Security-Policy, no inline scripts, no secrets in repo, `rel="noopener noreferrer"` on external links. |
| NFR-06 | Performance | No JS frameworks; total transfer < 300 KB excluding fonts; Lighthouse performance ≥ 90. |
| NFR-07 | Maintainability | Content separated from markup (`js/content.js`); automated tests check key parity across languages. |
| NFR-08 | Compatibility | Works in current Chrome, Safari, Firefox and Edge, desktop and mobile. |

## User stories
| ID | Story | Acceptance criteria |
|----|-------|---------------------|
| US-01 | As a **Kazakh-speaking teacher**, I want to read the site in Kazakh so that I understand it fully. | **AC-01** Given I open the site, When I press "ҚАЗ", Then all navigation, headings, body text and metadata are in Kazakh and `<html lang="kk">`. |
| US-02 | As a **returning visitor**, I want my language remembered so I don't switch every time. | **AC-02** Given I chose Russian earlier, When I reopen the site without `?lang`, Then it loads in Russian. |
| US-03 | As a **recruiter**, I want to see real work results quickly so I can judge fit. | **AC-03** Given I land on the home section, When I look at the first screen, Then I see role, four key result numbers and a "See my work" button. **AC-04** Given I click "See my work", When the page scrolls, Then the Work section with 4 positions is shown. |
| US-04 | As a **mobile visitor**, I want to navigate easily on my phone. | **AC-05** Given a 390 px screen, When I tap the menu button, Then a full navigation opens; When I tap a link or press Esc, Then it closes. **AC-06** Given a 390 px screen, When I scroll the whole page, Then nothing overflows horizontally. |
| US-05 | As a **classmate**, I want to see Rassul's KBTU education and courses. | **AC-07** Given I open Education, Then I see KBTU, Information Systems, 2024–2028 and the previous school. **AC-08** Given I open Learning, Then each course has a name and an accurate description. |
| US-06 | As a **potential collaborator**, I want a safe way to contact him. | **AC-09** Given I open Contact, Then I see Email, LinkedIn and GitHub links, and external links open in a new tab. **AC-10** Given I read Privacy, Then it states no cookies/trackers and what is not published. |
| US-07 | As a **keyboard or screen-reader user**, I want to use the site without a mouse. | **AC-11** Given I press Tab on load, Then "Skip to content" appears first and every interactive element shows a focus ring. |
| US-08 | As a **visitor following a broken link**, I want to find my way back. | **AC-12** Given I open `/does-not-exist`, Then I see a 404 page in three languages with a link home. |

## Prioritized backlog
| # | Item | Priority | Iteration | Status |
|---|------|----------|-----------|--------|
| 1 | Content inventory and privacy classification | Must | 1 | Done |
| 2 | Page skeleton, sections, i18n engine (FR-01..03, FR-12) | Must | 1 | Done |
| 3 | Kazakh, Russian, English content (US-01) | Must | 1 | Done |
| 4 | Responsive layout + mobile menu (US-04) | Must | 1 | Done |
| 5 | Visual design, animations, reduced-motion | Should | 1 | Done |
| 6 | Automated tests (T-01..T-10) | Must | 2 | Done |
| 7 | Security headers / CSP, 404 page | Must | 2 | Done |
| 8 | Fix review findings (overflow, outline font artifacts, CSP vs inline styles) | Must | 2 | Done |
| 9 | Deploy, test public URL, record evidence | Must | 2 | Done |
| 10 | 3D globe, mini-game (replaced a technical pipeline diagram after feedback), card tilt, count-up numbers, scroll progress (FR-13, FR-14) | Should | 3 | Done |
| 11 | Dark theme (FR-15) and ⌘K terminal (FR-16) | Should | 3 | Done |
| 12 | More languages (Turkish) | Could | backlog | Not started |

## Iterations and checkpoint changes
- **Iteration 3 (wow-factor):** after launch, added an interactive canvas 3D globe, an animated
  architecture flow, 3D card tilt, dark theme and a terminal. All new text added in three
  languages; all effects disabled under `prefers-reduced-motion`.
- **Iteration 1 (build):** skeleton, content in three languages, design. *After checkpoint:*
  GPA removed from the CV-based content (grades must not be published); school kept generic.
- **Iteration 2 (quality):** tests, CSP, 404 page, review fixes, deploy. *After checkpoint:*
  outlined display text replaced by solid colour (glyph overlap artefacts in variable font),
  hero font size reduced to stop overflow, inline styles of 404 moved to a file for CSP.
