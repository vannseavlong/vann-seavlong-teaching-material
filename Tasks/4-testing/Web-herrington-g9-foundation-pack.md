# Herrington Grade 9: Foundation week pack on the site, playable games

- **Owner:** VANN Seavlong
- **Claimed by:** (none)
- **Started / updated:** 2026-12-09 / 2026-12-09
- **Due:** none
- **Depends on:** Web-herrington-g9-pack (done)
- **Tier:** T2 · new pack data and routes under `/igcse/packs/**`; shared pack components changed (main G9 pack also gets answer checks)
- **Touches:** `scripts/packs/**`, `src/lib/packs/**`, `src/components/packs/**`, `src/app/igcse/packs/**`, `src/content/herrington/**`, `public/packs/**`, `Docs/architecture/content-model.md`

## Goal
Publish the Foundation pack for the week of 7 Dec 2026 (`Grade-9/Foundation-Week-2026-12-07/_build/fdata.py`) like the main G9 pack, with the games playable on the web.

## Done when
- [x] `export_pack.py` exports `fdata.py` (`--module fdata --meta`): worked-example figures, blank column layouts, repeat layouts and games
- [x] `/igcse/packs/g9-foundation-2026-12-07` cover, lessons 1 to 5, quiz, whole pack, new `/games` page (all games of the week)
- [x] Code breaker playable: typed answers show their key letter in the secret message; Check marks wrong answers; message shown when all correct
- [x] Times-table grid (timer, best time in the browser), magic squares and FDP table playable
- [x] Practice, challenge and repeat answers that are a single number, fraction, percentage, remainder or number list get a Check box (241 of 289 Foundation practice questions); other answers stay behind Show answers
- [x] A4 mode and print: PDF layout; whole pack prints 55 A4 pages (PDF: 55)
- [x] Build passes; lint clean on changed files; no em-dash added

## Notes
- The answer checks are in the shared pack components, so the main G9 pack gets them too where an answer is a plain value.
- Fraction answers must be in the same form as the model answer (simplest form, mixed or improper); rounding answers keep trailing zeros (13.0).
- Skipped G3 new tests: no test suite in the repo; checker cases run by hand with tsx.

## Feedback
