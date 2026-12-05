---
name: site-maintenance
description: Maintains Felipi's personal site (felipiadenildo.github.io), an Astro site with one English page (/) and one Portuguese page (/pt/), deployed to GitHub Pages by GitHub Actions. Covers changing text in both languages, replacing the CV PDF, adding blog posts to the Writing section, adjusting styles within the existing design, and checking the build before handover. Use when he asks to edit, update, add or review something on the personal site ("atualiza meu site", "troca o CV", "adiciona esse post no site", "isso quebrou no modo escuro"). Not for the blog (separate repository) or for CV LaTeX sources (desk/profile).
---

# Personal site maintenance

Repository `felipiadenildo/felipiadenildo.github.io`, folder `~/Projects/personal/site`. Map of files: `README.md`.

## Rules

- Facts come from `~/Projects/desk/profile/master-content.md`. A fact that is not there is a gap: ask, do not write it.
  A change made here goes back to the master.
- Every text change goes into both `src/data/en.ts` and `src/data/pt.ts`. English is written as English, not
  translated word for word (skill `writing-review-personal`, then `writing-remove-ai-tells`).
- Never on the site: phone number, the cover letter, the restricted story in master section 10.
- Keep the design: tokens at the top of `src/styles/site.css` (palette from the profile photo, Inter, one accent).
  Reference links to organizations look like plain text (`a.ref`); only real destinations use the accent `.ext` link.
- Sentences up to 25 words, no em dashes, nothing from `~/Projects/desk/profile/bin/lint-text.txt`.
- Commits and pushes are his. Pushing to `main` publishes the site.

## Steps

1. Edit the data files (or `Page.astro` / `site.css` for structure and style).
2. `npm run build && npm run check`. Every line must say ok; the probe covers both pages, both themes and six sizes.
3. Lint the visible text: extract it from `dist/index.html` and `dist/pt/index.html` and run `bin/lint-text` on it.
4. Show him the diff and the check output, then give the commit and push commands for him to run.

## Common changes

- CV: in `~/Projects/desk/profile`, `./sync_cvs.sh` copies the newest bilingual CV to `public/cv/` (CV only).
- New post in Writing: add it first in the `posts` list of both data files (keep three), put the cover at
  `src/assets/posts/<slug>.jpg` (the blog's Open Graph image, about 640 px wide).
- Link preview image: edit `scripts/og/og.html`, then `bash scripts/og/build.sh`.
- "Updated" date under the contacts: `SITE.updated` in `src/data/site.ts` and `ui.updated` in both data files.
