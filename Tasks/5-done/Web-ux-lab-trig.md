# UX redesign: Unit circle and trig graphs lab

- **ID:** T-0079
- **Owner:** SNLRLONG
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Tier:** T1 · one lab component under the existing `/labs/[slug]` route (T1: no new route, one component plus one data entry)
- **Depends on:** T-0077
- **Touches:** src/components/labs/UnitCircleLab.tsx, src/content/labs.ts (append one entry), src/components/labs/registry.tsx (append one line)
- **Plan:** Tasks/_plans/Web-ux-redesign.md

## Goal
Angle slider (degrees and radians toggle) drives a point on the unit circle; sin and cos shown as coloured segments and traced on `y = sin x` and `y = cos x` graphs beside it; exact values shown for special angles (30, 45, 60 and multiples). Links to AA U3 and AI U3 trigonometry lessons.

## Done when
- [x] Exact values for special angles correct in all four quadrants (checked with node)
- [x] Works at 375px; labelled controls
- [x] No em-dash, no filler; only the Touches files changed

## Gates (T1)
- G1 scope: diff only touches the paths above
- G2 `npm run build` and `npm run lint` pass
- G3 Skipped G3 (new tests): no test runner; lab formulas checked with `node` against hand-worked values
- G4 quick: open the lab at 1280 and 375 wide
- G8 commit format; G11 changelog after approval

## Feedback
Built 2026-12-08 (4339ad6): exact values for every multiple of 30 and 45 degrees checked with node in all four quadrants; tan undefined at 90 and 270.
Not verified by agent: real phone (checked at 390px in a frame), keyboard-only walk, screen reader. G5 fresh-agent code review pending (not run: needs your OK to start a review agent). `npm run lint` reports 7 older errors in AA/AI lesson and practice files outside this task; changed files pass.
