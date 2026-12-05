# T8 — Deployment, launch evidence and reflection

## Launch record
| Field | Value |
|-------|-------|
| Public URL | https://tsis1-site.vercel.app |
| Hosting | Vercel (free Hobby plan), static deployment |
| Repository | private GitHub repository `tsis1-personal-site` |
| Final commit | see `git rev-parse --short HEAD` / tag `v1.0.0` |
| Launch date | 05.12.2026 |
| Screenshots | add desktop + mobile screenshots of kk / ru / en to the report |

## Hosting limitations
- The brief recommends InfinityFree; this site is hosted on Vercel instead. The site is
  plain static files, so the same folder can be uploaded to InfinityFree `htdocs/` without changes
  (only `vercel.json` headers would need an `.htaccess` equivalent).
- Fonts load from Google Fonts; if that CDN is blocked, system fallback fonts are used.
- One-page design: search engines index one URL with the default language.

## Reflection (draft — rewrite in your own words, 400–600 words)

The first prompt was broad: build a strong personal website from my CV that satisfies the
TSIS brief and deploy it. The first useful thing the AI agent did was not code — it read the
brief and my CV side by side and pointed out what was missing: my previous school, hobbies,
course list, and a conflict between the recommended hosting and my plan to use Vercel. That
already changed the project: I had to decide what is public and what is not before any page existed.

The first generated version was close to the final structure: one HTML page, all text in a
single content file with three languages, and a small JavaScript engine for switching. What
changed after that was mostly quality, and every change came from verification rather than
from the first prompt. Screenshots at 1440 and 390 pixels showed that my surname overflowed
the screen and that the outlined font drew ugly internal lines; both were fixed. A full-page
screenshot revealed a CSS selector that styled the wrong list. Adding a strict Content
Security Policy broke the inline styles of the 404 page, so they moved into a file. Removing
the GPA was a privacy decision: it is in my CV, but the brief forbids publishing grades.

I verified the work in layers. Automated tests check that the three languages have exactly
the same keys, that there are no empty or placeholder strings, that Kazakh-specific letters
are really used, that every navigation link has a target, that external links are safe, and
that no phone number, address or GPA appears. On the live site I checked HTTP status of all
assets, the security headers, the 404 page and that JavaScript runs under the CSP by dumping
the rendered DOM in Kazakh. I also read every translation myself, because the brief counts
misleading text as incomplete.

The agentic review was the most useful step after the first version. A separate reviewer
agent found a real bug I had missed — the sticky header could scroll away because of an
`overflow-x` rule on the body — plus two missing navigation links, low-contrast small text, a
language-persistence flaw and wording drift in Kazakh. I checked every finding in the code before
fixing it. I corrected one suggestion (full HTML fallback for no-JS visitors) into a lighter
`<noscript>` contact block, and rejected one (translating the `ALA` time-zone code).

Remaining limitations: the site is hosted on Vercel rather than InfinityFree; without
JavaScript only English labels are shown; and browser testing on every platform plus
Lighthouse scores still depend on my manual runs.

The next improvement would be separate pre-rendered pages per language (`/kk/`, `/ru/`, `/en/`)
so that search engines and no-JS visitors get the right language, followed by a dark theme
and a Turkish version.
