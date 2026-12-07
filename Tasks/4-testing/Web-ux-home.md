# UX redesign: guided homepage with course finder and About

- **ID:** T-0078
- **Owner:** SNLRLONG
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Tier:** T2 · replaces the homepage, new shared CourseFinder component
- **Depends on:** T-0077 (reads `src/content/labs.ts`)
- **Touches:** src/app/page.tsx, src/components/home-learn/**, src/lib/site.ts
- **Plan:** Tasks/_plans/Web-ux-redesign.md (wireframe under "Home")

## Goal
Rebuild `/` as in the plan wireframe: hero (what the site is, two buttons, catalog counts), CourseFinder (step 1 curriculum cards, step 2 grade then subject chips, step 3 course cards; state in URL query and `localStorage`), "How each course is organised", Simulation Lab teaser (3 cards from `labs.ts`), About the teacher (`AUTHOR_BIO` in `site.ts`, initials avatar), Recently added (3 items).

## Done when
- [x] First paint (no JS) shows a complete finder with a default choice, never blank
- [x] `/?curriculum=aia&grade=aia-grade-9#find` opens with that choice; changing the choice updates the URL without reload
- [x] Subject row hidden when the grade has one subject; empty curriculum shows the coming-soon line
- [x] Counts in the hero come from the catalog (not typed by hand)
- [x] `CurriculumPicker` removed if unused
- [x] Keyboard: steps reachable by Tab, chips are buttons with `aria-pressed`
- [x] No em-dash, no filler text; About text is the draft marked for owner edit in `site.ts`
- [x] Only the Touches files changed

## Gates (T2)
- G1 scope: diff only touches the paths above
- G2 `npm run build` and `npm run lint` pass
- G3 Skipped G3 (new tests): no test runner in repo; covered by `assertCatalog()` at build and the user test
- G4 user test: see "What to check"
- G5 code review by a fresh agent (not the builder)
- G6 not needed: no auth, personal data or server input
- G7 docs: CLAUDE.md "Project Structure" and `Docs/architecture/content-model.md` if a contract changes
- G8 commit format; G11 changelog after approval

## What to check (user)
`/` on desktop and phone: pick each curriculum, grade and subject; reload; share a URL; read the About text and edit it if needed.

## Feedback
Built 2026-12-08 (1ecb5ea): server HTML holds every section (no-JS first paint); curriculum, grade and subject choices, shared URL with #find, and remembered choice checked at 1280 and 390. About text is a draft in src/lib/site.ts for you to edit.
Not verified by agent: real phone (checked at 390px in a frame), keyboard-only walk, screen reader. G5 fresh-agent code review pending (not run: needs your OK to start a review agent). `npm run lint` reports 7 older errors in AA/AI lesson and practice files outside this task; changed files pass.
