# AIA Grade 6: weekly Student Pack on the site, a code breaker in every lesson

- **Owner:** VANN Seavlong
- **Claimed by:** (none)
- **Started / updated:** 2026-12-09 / 2026-12-09
- **Due:** none
- **Depends on:** Web-herrington-g9-foundation-pack (pack components and games)
- **Tier:** T2 · new pack data and routes under `/aia/packs/**`; shared pack components and routes made course-aware (G9 packs must look the same)
- **Touches:** `scripts/packs/**`, `src/lib/packs/**`, `src/components/packs/**`, `src/app/igcse/packs/**`, `src/app/aia/**`, `src/content/aia/**`, `src/content/herrington/index.ts`, `src/lib/display-mode.ts`, `public/packs/**`, `Docs/architecture/content-model.md`

## Goal
Publish the Grade 6 pack for the week of 7 Dec 2026 (`Grade-6/_build/data.py`) like the G9 packs (web pages, A4 print mode, typed answer checks) and add a code breaker game to each of the 5 lessons.

## Done when
- [x] `export_pack.py` exports the G6 `data.py` (no sections or tiers, warm-up check, quiz lesson refs, Easy start examples, frames on practice, homework and quiz) and merges web games from `--games`
- [x] `/aia/packs/g6-2026-12-07`: cover, warm-up, lessons 1 to 5, games, quiz, whole pack; listed on the AIA Grade 6 course
- [x] One code breaker per lesson (place value, rounding, written methods, order of operations, multi-step problems); answers computed in Python; key decoys are the lesson's common mistakes
- [x] G9 packs unchanged apart from the shared route code (`/igcse/packs/**` still built)
- [x] Build passes; lint clean on changed files; no em-dash added

## Notes
- Course placement: the G6 tutoring pack sits under AIA Grade 6 Mathematics, next to the existing G6 sheets.
- The code breakers are web additions: the printed PDF on the site is the original pack without them; A4 mode of a lesson prints the game too.

## Feedback
