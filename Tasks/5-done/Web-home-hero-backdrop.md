# Home hero backdrop and wider search

- **Owner:** VANN Seavlong
- **Tier:** T1 (UI tweak: home hero plus the navbar search trigger)
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Depends on:** none
- **Touches:** `src/components/home-learn/HeroSurface.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/components/search/SearchButton.tsx`, `src/lib/site.ts`, `src/app/layout.tsx`, `src/components/layout/Footer.tsx`, `src/app/copyright/page.tsx`

## Goal
Make the home hero more attractive with a maths-themed background and a cursor effect; make the navbar search button wider.

## Done when
- [x] Hero has a graph-paper grid, plotted sine and parabola curves and drifting maths symbols (md and up)
- [x] Cursor spotlight brightens the grid under the pointer; curves and symbols drift slightly against the cursor (parallax)
- [x] Effects off for touch input; animation and parallax off under reduced motion
- [x] Search trigger is 288px (lg) / 320px (xl) with placeholder text and `/` hint
- [x] Every mention of the owner links to the portfolio (`AUTHOR_URL`): footer, home About (name + "View my portfolio"), copyright page, metadata author url
- [x] `npm run build` passes, eslint clean

## Feedback
- 2026-12-08: link owner mentions to the portfolio https://vann-seavlong.vercel.app/ (done).
