# Herrington Grade 9: coursebook chapters, citation and copyright page

- **Owner:** VANN Seavlong
- **Claimed by:** (none)
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Depends on:** Web-herrington-curriculum (done)
- **Tier:** T2 · new route `/copyright`; edits shared `CoursePage`, `Footer` and catalog `types.ts`
- **Touches:** `src/content/herrington/index.ts`, `src/lib/catalog/types.ts`, `src/components/course/CoursePage.tsx`, `src/components/layout/Footer.tsx`, `src/app/copyright/page.tsx`, `src/app/sitemap.ts`, `Docs/architecture/content-model.md`

## Goal
Add the 24 chapters of the Cambridge IGCSE Mathematics Core and Extended Coursebook (3rd ed.) as units of the Herrington Grade 9 course, cite the book properly, and state site-wide that the material is for educational use only and does not reproduce copyrighted text.

## Done when
- [x] 24 chapters (`chapter-1` .. `chapter-24`, label "Chapter"), book titles and order, summaries in our own words, 0580 syllabus area per chapter, status coming-soon
- [x] Optional `Course.source` (citation) rendered on the course page header ("Follows ...") and in a "Reference and copyright" block (`#reference`)
- [x] `/copyright` page: educational purpose, what is and is not taken, book list from the catalog, IB syllabus documents, IB past-paper / Questionbank credit, trademarks and non-affiliation, corrections contact
- [x] Footer: educational-use line and link; `/copyright` in sitemap
- [x] Build and lint (changed files) pass

## Notes
- Chapter list source: retailer listing of the 3rd edition (prestantia.org, ISBN 9781009297912, May 2023); later chapters match Cambridge's own listings in search results. cambridge.org blocks automated reading. **Owner to check chapter titles against the printed contents page.**
- Copyright: only chapter titles and order are used (facts, cited). No text, examples or exercises from the book.
- The copyright page states honestly that two IB AI papers (`past-paper-practice-2`, `past-paper-end-of-semester`) use credited IB questions.
- G5: /code-review (low) on the diff, no findings.
- Skipped G3 new tests: no test suite in the repo; catalog integrity check runs in the build.

## Feedback
