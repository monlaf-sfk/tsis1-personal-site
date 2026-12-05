# T5 — Three-language and accessible experience

## Languages
- Complete Kazakh, Russian and English versions of all content, navigation labels, buttons,
  game texts, terminal messages, ARIA labels, page title and meta description.
- Language switcher (ҚАЗ / РУС / ENG) is in the sticky header on every screen and inside the open
  mobile menu, so a visitor can switch from any section without losing position.
- Language priority: `?lang=` link → saved choice → browser language → English. The choice is saved
  only when the visitor presses a button.
- `<html lang>` is updated to `kk`, `ru` or `en`; the document is UTF-8; fonts load the
  `cyrillic-ext` subset so Kazakh letters ә ғ қ ң ө ұ ү һ і render (checked on the deployed site,
  screenshots 01, 04, 09, 10).
- Consistent structure: automated test T-02 fails if any language has a missing key or a different
  number of items; T-25 checks the right script per language.
- Translations were drafted with AI assistance and reviewed by the author; an agentic review found
  and fixed three wording problems in Kazakh/Russian (defect D-11).

## Accessibility
- Skip link, semantic landmarks, one `h1`, logical heading order.
- Visible focus ring on every interactive element; mobile menu moves focus and makes the page
  behind it inert; terminal is a modal dialog with focus trap and Esc.
- Contrast: small accent text uses a darker red (≈ 5.3:1); verified after review (D-08).
- `prefers-reduced-motion`: globe, scrambles, marquee, reveals and game animations are reduced.
- Game cards are real buttons with descriptive `aria-label` in the current language.
