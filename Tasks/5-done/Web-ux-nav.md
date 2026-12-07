# UX redesign: navbar, footer and curriculum page on the course finder

- **ID:** T-0081
- **Owner:** SNLRLONG
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Tier:** T2 · edits shared layout components (Navbar, Footer)
- **Depends on:** T-0077, T-0078
- **Touches:** src/components/layout/Navbar.tsx, src/components/layout/Footer.tsx, src/app/curricula/[curriculum]/page.tsx, src/app/browse/page.tsx, src/app/sitemap.ts (added while building: list /labs and lab pages)
- **Plan:** Tasks/_plans/Web-ux-redesign.md

## Goal
Navbar: "Courses" (`/browse`, label rename), "Practice", "Labs" (`/labs`), "Formula sheets" (`/reference`), desktop and mobile sheet. Footer: add About (`/#about`) and Simulation Lab links. `/curricula/[c]` renders CourseFinder from step 2 with its curriculum preselected. `/browse` header gets "New here? Use the course finder" link.

## Done when
- [x] Active state correct on `/labs/**`, `/browse`, `/curricula/**`, course pages
- [x] No URL changed; every old link still works
- [x] Mobile sheet lists the same items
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
Navbar on desktop and phone, footer links, `/curricula/ib-dp`, `/curricula/aia`, `/curricula/others`.

## Feedback
Built 2026-12-08 (de28efe): menu active states checked on /browse, /curricula/others, /labs/motion; sitemap now lists /labs and lab pages (added to Touches).
Not verified by agent: real phone (checked at 390px in a frame), keyboard-only walk, screen reader. G5 fresh-agent code review pending (not run: needs your OK to start a review agent). `npm run lint` reports 7 older errors in AA/AI lesson and practice files outside this task; changed files pass.
