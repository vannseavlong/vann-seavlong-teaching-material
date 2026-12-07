# Add Herrington International School curriculum

- **Owner:** VANN Seavlong
- **Claimed by:** (none)
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Depends on:** none
- **Tier:** T1 · new content pack (data only), one-class UI tweak in CourseFinder, copy text. No new route (generic `/courses/[id]`).
- **Touches:** `src/content/herrington/index.ts`, `src/lib/catalog/index.ts` (PACKS), `src/components/home-learn/CourseFinder.tsx` (grid columns), `src/lib/site.ts`, `src/app/layout.tsx`, `src/app/browse/page.tsx`, `src/content/others/index.ts` (comment), `Docs/architecture/content-model.md`, `CLAUDE.md`

## Goal
A new Grade 9 student is from Herrington International School (https://www.his.edu.kh/, Cambridge pathway, IGCSE Mathematics textbook). Add it as its own curriculum next to AIA. Nothing existing is removed.

## Done when
- [x] Curriculum `herrington`, level Grade 9, course `herrington-g9-igcse-math` at `/courses/herrington-g9-igcse-math`
- [x] Appears in the home course finder, `/browse`, `/curricula/herrington`, search, footer
- [x] Course finder curriculum cards fit 4 curricula (2 cols on small, 4 on large)
- [x] `npm run build` and `npm run lint` pass

## Notes
- Textbook confirmed by the owner: Cambridge IGCSE Mathematics Core and Extended Coursebook, 3rd edition (Karen Morrison, Nick Hamshaw, CUP) → syllabus 0580. Course carries Core / Extended tracks (like IB SL / HL).
- Skipped G3 new tests: data-only change; the catalog integrity check runs in the build.

## Feedback
- 2026-12-08: owner sent the textbook cover. Course renamed to Grade 9 Cambridge IGCSE Mathematics, syllabus 0580 and coursebook named, Core/Extended tracks added.
