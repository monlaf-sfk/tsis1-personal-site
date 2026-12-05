# T6 — Testing, security and quality

Public URL: https://rassul-kerimzhanov.vercel.app
Automated suite: `node --test tests/` (11 tests, Node 18+, no dependencies).

## Test log
| Test ID | Type | What | Steps | Expected | Result |
|---------|------|------|-------|----------|--------|
| T-01 | Auto | Languages exist | `node --test` | kk, ru, en present | Pass |
| T-02 | Auto | Translation parity | `node --test` | identical keys and list lengths | Pass |
| T-03 | Auto | No empty/placeholder text | `node --test` | no "", lorem, TODO | Pass |
| T-04 | Auto | Kazakh letters present | `node --test` | ә ғ қ ң ө ұ ү һ і used | Pass |
| T-05 | Auto | All `data-i18n` keys resolve | `node --test` | every key in 3 languages | Pass |
| T-06 | Auto | HTML basics | `node --test` | lang, UTF-8, viewport, one h1, skip link | Pass |
| T-07 | Auto | Navigation ↔ sections | `node --test` | every nav href has a section and every section has a nav link | Pass |
| T-08 | Auto | Safe external links | `node --test` | `rel="noopener noreferrer"` | Pass |
| T-09 | Auto | No private data | `node --test` | no phone/GPA/address | Pass |
| T-10 | Auto | Language buttons | `node --test` | kk/ru/en buttons | Pass |
| T-11 | Manual | Language switch | Open site, press ҚАЗ → РУС → ENG on Work section | Text changes, stays on Work, URL `?lang=` updates, `<html lang>` updates | _to confirm by author_ |
| T-12 | Manual | Persistence | Choose РУС, close tab, open `/` | Opens in Russian | _to confirm by author_ |
| T-13 | Manual | Responsive 390 px | Headless Chrome 390×844 + phone | Single column, no horizontal scroll, menu works | Pass (after fix D-01) |
| T-14 | Manual | Responsive 1440 px | Headless Chrome 1440×900 | Name fits on 2 lines, 4 stats in a row | Pass (after fix D-01) |
| T-15 | Manual | Mobile menu | Tap ≡, tap link; reopen, press Esc | Drawer opens/closes, focus returns to button | _to confirm by author_ |
| T-16 | Manual | Keyboard | Tab from page load | Skip link first, visible focus on all controls | _to confirm by author_ |
| T-17 | Deployed | Assets | `curl` index, css, js, favicon | HTTP 200 | Pass |
| T-18 | Deployed | 404 page | open `/nope-404` | HTTP 404, three-language page | Pass |
| T-19 | Deployed | HTTPS + headers | `curl -I` | HSTS, CSP, nosniff present | Pass |
| T-20 | Deployed | JS under CSP | headless Chrome `--dump-dom ?lang=kk` | `<html lang="kk">`, Kazakh title, lists rendered | Pass |
| T-21 | Deployed | Kazakh glyphs | visual check of kk version | ә ғ қ ң ө ұ ү һ і rendered in Unbounded/Golos | Pass |
| T-22 | Manual | Browser compatibility | Chrome, Safari, Firefox (desktop), Safari iOS | Same layout, switching works | _to run by author_ |
| T-23 | Manual | Lighthouse | DevTools → Lighthouse, mobile + desktop | a11y ≥ 95, perf ≥ 90 | _to run by author, paste scores_ |
| T-25 | Auto | Correct script per language | `node --test` | no Cyrillic in en; kk/ru mostly Cyrillic; no Kazakh letters in ru | Pass |
| T-26 | Manual | 3D globe | Drag globe with mouse and finger; reduce-motion on | Rotates; static frame with reduced motion | _to confirm by author_ |
| T-27 | Auto (CDP) | Terminal | Chrome DevTools Protocol script: open via hero button, ⌘K and floating button; run `help`, `whoami`, `sudo`, `lang kk`, unknown command, `goto projects`, `theme`; Esc | Opens 3 ways, focus in input, output correct, `<html lang="kk">`, Esc closes, goto scrolls, theme toggles | Pass |
| T-28 | Manual | Dark theme | Toggle theme, reload | Theme persists, contrast readable | _to confirm by author_ |
| T-29 | Auto (CDP) | Mini-game | Script starts game, clicks red cards, one green card, waits for end, at 1440 px and 390 px | Score updates, green click penalised, overlay with result, totals in HUD = result text | Pass (after fix D-14) |
| T-24 | User test | Another person uses the site | A friend (not involved in the project) opened the public URL and was asked to find out who Rassul is: studies, work, projects, contacts | Finds the key information without help | Pass — understood everything about the author in about 2 minutes; no defects reported (device and language not recorded) |

## Traceability (acceptance criterion → test)
| AC | Requirement | Tests | Result |
|----|-------------|-------|--------|
| AC-01 | FR-02, FR-12, US-01 | T-02, T-04, T-05, T-11, T-20, T-21 | Pass |
| AC-02 | FR-03, US-02 | T-12 | pending T-12 |
| AC-03 | FR-01, US-03 | T-14 | Pass |
| AC-04 | FR-06, FR-10 | T-07, T-11 | Pass |
| AC-05 | FR-10, US-04 | T-15 | pending T-15 |
| AC-06 | NFR-01, US-04 | T-13 | Pass |
| AC-07 | FR-04, US-05 | T-05, visual | Pass |
| AC-08 | FR-05, US-05 | T-03, visual | Pass |
| AC-09 | FR-09, NFR-05 | T-08 | Pass |
| AC-10 | FR-09, NFR-04 | T-09 | Pass |
| AC-11 | NFR-03, US-07 | T-06, T-16, T-23 | T-06 pass; T-16, T-23 pending |
| AC-12 | FR-11, US-08 | T-18 | Pass |

## Defects and corrections
| ID | Defect | Found by | Fix | Commit |
|----|--------|----------|-----|--------|
| D-01 | Surname overflowed the viewport at 1440 px and 390 px; the dot wrapped to a new line | Screenshot review | Hero font-size reduced to `clamp(1.9rem, 8.6vw, 7.4rem)`, 9.4vw on phones | initial release |
| D-02 | Outlined surname showed overlapping internal contours of the variable font | Screenshot review | Replaced `-webkit-text-stroke` with solid vermilion | initial release |
| D-03 | Second list ("Extracurricular") first item also got the large headline style | Full-page screenshot | Selector narrowed to `#ach-list` | initial release |
| D-04 | Inline `<style>` in 404.html would be blocked by the new CSP | Code review vs NFR-05 | Moved to `css/404.css` | initial release |
| D-06 | Sticky header could scroll away: `body{overflow-x:hidden}` made body a scroll container | Agentic review | Removed; `html{overflow-x:clip}` kept | review fixes |
| D-07 | Nav missed About and Interests sections (FR-10) | Agentic review | Links added in 3 languages; T-07 now checks both directions | review fixes |
| D-08 | Small vermilion text/backgrounds ≈ 3.5:1 contrast | Agentic review | Darker `--signal-ink` (≈ 5.3:1) for small text and hover | review fixes |
| D-09 | First visit saved auto-detected language, shared `?lang=` links overwrote saved choice | Agentic review | Save only on explicit button click | review fixes |
| D-10 | Mobile menu did not move focus; page behind stayed tabbable | Agentic review | Focus first link on open, `inert` on main/footer | review fixes |
| D-11 | Kazakh: «көшу модулі» meant relocation, not dormitory move-out; «хат» ambiguous | Agentic review | Rephrased | review fixes |
| D-12 | Terminal was hard to discover (only ⌘K, hidden header button on phones) | User feedback | Floating "terminal" button, button in hero, one-time teaser bubble | v1.1.1 |
| D-13 | On phones the page was wider than the screen (fixed grain layer with `inset:-50%`, drawer links too wide), so the floating button sat off-screen | CDP probe of element widths at 390 px | `inset:0` for grain, drawer hidden with `clip-path`, smaller wrapping drawer links | v1.1.1 |
| D-14 | Mini-game: cards expiring after the end still added to "Lost", so HUD and result differed | CDP game test | Expiry ignored when game is over | v1.2.0 |
| D-15 | Open mobile menu: language and theme buttons were dark-on-dark and invisible | Screenshot for the report | Controls switch to light colours while the drawer is open | v1.2.2 |
| D-05 | Footer "Source" link would 404 for visitors while the repo was private | Review | Link removed; restored after the repo was made public | initial release / v1.2.1 |

## Security and dependability review
- **HTTPS:** Vercel serves HTTPS only; HSTS header set (T-19).
- **Input validation:** the site has no forms and accepts only `?lang`, which is checked
  against a whitelist (`kk|ru|en`); anything else falls back to English.
- **XSS:** all dynamic text inserted with `textContent`, never `innerHTML`; CSP forbids
  inline and third-party scripts.
- **Secrets:** none needed; `.vercel/` git-ignored; full history scanned for tokens/keys before the repository was made public.
- **Authentication:** not used (no restricted content), so no login page.
- **Graceful failure:** storage errors caught; no-JS users still see English labels and
  a `<noscript>` contact note; unknown URLs → 404 page.
- **Backup:** source in git, pushed to a public GitHub repository (https://github.com/monlaf-sfk/tsis1-personal-site); Vercel keeps every deployment.
