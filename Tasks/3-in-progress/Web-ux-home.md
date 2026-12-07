# UX redesign: guided homepage with course finder and About

- **ID:** T-0078
- **Owner:** SNLRLONG
- **Claimed by:** Claude, 2026-12-08
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Tier:** T2 · replaces the homepage, new shared CourseFinder component
- **Depends on:** T-0077 (reads `src/content/labs.ts`)
- **Touches:** src/app/page.tsx, src/components/home-learn/**, src/lib/site.ts
- **Plan:** Tasks/_plans/Web-ux-redesign.md (wireframe under "Home")

## Goal
Rebuild `/` as in the plan wireframe: hero (what the site is, two buttons, catalog counts), CourseFinder (step 1 curriculum cards, step 2 grade then subject chips, step 3 course cards; state in URL query and `localStorage`), "How each course is organised", Simulation Lab teaser (3 cards from `labs.ts`), About the teacher (`AUTHOR_BIO` in `site.ts`, initials avatar), Recently added (3 items).

## Done when
- [ ] First paint (no JS) shows a complete finder with a default choice, never blank
- [ ] `/?curriculum=aia&grade=aia-grade-9#find` opens with that choice; changing the choice updates the URL without reload
- [ ] Subject row hidden when the grade has one subject; empty curriculum shows the coming-soon line
- [ ] Counts in the hero come from the catalog (not typed by hand)
- [ ] `CurriculumPicker` removed if unused
- [ ] Keyboard: steps reachable by Tab, chips are buttons with `aria-pressed`
- [ ] No em-dash, no filler text; About text is the draft marked for owner edit in `site.ts`
- [ ] Only the Touches files changed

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
