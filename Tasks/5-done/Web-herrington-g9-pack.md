# Herrington Grade 9: weekly Student Pack on the site (phase 1)

- **Owner:** VANN Seavlong
- **Claimed by:** (none)
- **Started / updated:** 2026-12-09 / 2026-12-09
- **Due:** none
- **Depends on:** Web-herrington-ch1-lesson (done)
- **Tier:** T2 · new routes `/igcse/packs/**`; shared `display-mode.ts` (A4 prefixes); catalog resource
- **Touches:** `scripts/packs/**`, `src/lib/packs/**`, `src/components/packs/**`, `src/app/igcse/packs/**`, `src/content/herrington/**`, `src/lib/display-mode.ts`, `public/packs/**`, `Docs/architecture/content-model.md`
- **Plan:** "G9 Week Pack on the website: interactive plan" (Claude doc, project Teaching Materials). Phases 2 to 4 (answer checking, widgets, speed rounds, quiz marking) are separate tasks.

## Goal
Publish the Week of 7 Dec 2026 G9 Student Pack on the site from the same `data.py` that builds the PDF: web layout for reading on any screen, A4 mode and print matching the PDF.

## Done when
- [x] `scripts/packs/export_pack.py` exports `data.py` to `src/content/herrington/packs/<id>.json` (answers stay computed by sympy)
- [x] Pack loader validates the JSON at build (lesson numbers, accents, cols, 3 repeat rounds, quiz Core total)
- [x] `/igcse/packs`, `/igcse/packs/<id>` (cover), `/<id>/lesson-1..5`, `/<id>/quiz`, `/<id>/all`
- [x] Web mode: responsive, answers per set behind "Show answers"; homework and quiz answers not shown
- [x] A4 mode + Print (A4): PDF layout, writing boxes, page per lesson, footer "Page x of y"
- [x] Pack listed on the Herrington course page, `/practice`, search; student PDF download (answer key not published)
- [x] Build passes; lint clean on changed files; no em-dash

## Notes
- Print checked with headless Chrome: whole pack prints as 38 A4 pages (current PDF: 37). Cover, lesson banners, set boxes, repeat table, quiz and footer checked against the PDF.
- Web mode keeps the lesson accent on small markers only (neutral rule); A4 mode uses the PDF accent colours.
- Section switcher is anchor links, not tabs, so A4 and print show every section.
- Skipped G3 new tests: no test suite in the repo; the pack loader's build-time check covers the data shape.
- G5: code review not run by a separate agent in this session; left to the PR review.

## Feedback
