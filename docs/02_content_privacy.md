# T2 — Content, privacy and ethics

## Content inventory (identical in kk / ru / en)
| Section | Items | Source | Owner |
|---------|-------|--------|-------|
| Hero | name, role, intro, 4 result numbers | Author's CV | Rassul Kerimzhanov |
| About | 2 paragraphs | Author's CV, own words | Rassul Kerimzhanov |
| Education | KBTU (Information Systems, 2024–2028), secondary school | Author | Rassul Kerimzhanov |
| Learning | 5 courses with descriptions | Author's KBTU coursework | Rassul Kerimzhanov |
| Work | 4 positions, 11 bullet points | Author's CV | Rassul Kerimzhanov |
| Projects | 6 projects | Author's CV | Rassul Kerimzhanov |
| Achievements / extracurricular | 4 + 3 items | Author's CV | Rassul Kerimzhanov |
| Interests | 5 items, Unicode glyph icons | Author | Rassul Kerimzhanov |
| Plans | 3 items | Author | Rassul Kerimzhanov |
| Contact | email, LinkedIn, GitHub | Author | Rassul Kerimzhanov |
| Fonts | Unbounded, Golos Text, JetBrains Mono | Google Fonts | OFL 1.1 |
| Favicon, grain texture | inline SVG | own work | Rassul Kerimzhanov |

No photographs, certificates or third-party images are published. No information about other people.

## Personal data classification
| Detail | Class | Reason |
|--------|-------|--------|
| Full name | Public | Professional identity |
| City (Almaty) and time zone | Public | Useful for collaborators; not an address |
| University, major, years | Public | Required by the brief |
| School | Public, generic | Name omitted — not needed |
| Employers, roles, results | Public | Already public on LinkedIn/CV; no confidential numbers beyond the CV |
| Email | Public, obfuscated | Assembled by JS at runtime to reduce scraping |
| LinkedIn, GitHub | Public | Professional links |
| Phone number | Omitted | Unnecessary personal data |
| Home address | Omitted | Safety |
| GPA / grades | Omitted | Explicitly forbidden by the brief |
| Documents, ID numbers, photos | Omitted | Not needed; would require an authenticated area |

## Privacy and ethical risk assessment
- **Oversharing:** only professional data is published; automated test T-09 fails the build
  if a phone pattern, GPA or street address appears.
- **Copyright:** only OFL fonts and own artwork; licenses listed in README.
- **False claims:** every number (2M+ users, $200→$50, ~70%, 4.2→4.6, ICPC quarterfinal) comes
  from the author's CV and was checked by the author. AI-generated drafts were reviewed line by line.
- **Bias in generated text:** AI drafts tended to inflate ("world-class", "expert"). Such wording
  was removed; neutral, verifiable phrasing was kept. Kazakh text was reviewed by the author for
  naturalness, not only literal correctness.
- **Account security:** GitHub and Vercel accounts must use 2FA (author confirms before submission); repository is public, history scanned before publishing; no secrets
  or tokens in the repository; `.vercel/` is git-ignored.

## Contact method
Email link (obfuscated), LinkedIn and GitHub. No contact form — this avoids storing
visitor data and needs no server-side input validation.
