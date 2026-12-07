# Herrington Grade 9 IGCSE: Chapter 1 lesson (Review of number concepts)

- **Owner:** VANN Seavlong
- **Claimed by:** (none)
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Depends on:** Web-herrington-units (done)
- **Tier:** T2 · new route `/igcse/chapter-1/lesson`; `KNOWN_ROUTES` in catalog
- **Touches:** `src/app/igcse/chapter-1/lesson/**`, `src/content/herrington/index.ts`, `src/lib/catalog/index.ts` (KNOWN_ROUTES)

## Goal
First lesson for the Herrington Grade 9 course, following the lesson convention (hero, contents, topic sections with key idea, rule box, visual, worked examples, practice, summary). All explanations, examples and practice are original; nothing from the coursebook is reproduced.

## Done when
- [x] 5 topics: types of number; factors, multiples, HCF and LCM; squares, cubes and roots; order of operations; directed numbers and ordering
- [x] Each topic: key idea, rule box, visual (table, factor tree, BIDMAS flow, number line), worked examples, practice with hidden solution; all answers checked by hand
- [x] Chapter 1 on the course page: "Open lesson", 5 topic links, status available; lesson listed as a resource (search, recently added)
- [x] Topic list lives in `CHAPTER_LESSON_TOPICS` (content file); page reads it
- [x] Build passes; lint clean on changed files; no em-dash

## Notes
- Route `/igcse/chapter-N/lesson` for later chapters; add the chapter's topics to `CHAPTER_LESSON_TOPICS`.
- All topics tagged Core + Extended (chapter 1 content is in both syllabuses).
- G4: page served 200 with all section anchors; not viewed in a browser (two Chrome browsers connected, left to the owner's test). Check the number line and factor tree visuals.
- G5: /code-review (low), no findings.
- Skipped G3 new tests: no test suite; catalog integrity check runs in the build.

## Feedback
