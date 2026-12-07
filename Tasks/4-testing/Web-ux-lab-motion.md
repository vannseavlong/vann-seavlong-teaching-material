# UX redesign: Motion graphs lab (Grade 10 Physics)

- **ID:** T-0080
- **Owner:** SNLRLONG
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Tier:** T1 · one lab component under the existing `/labs/[slug]` route
- **Depends on:** T-0077
- **Touches:** src/components/labs/MotionLab.tsx, src/content/labs.ts (append one entry), src/components/labs/registry.tsx (append one line)
- **Plan:** Tasks/_plans/Web-ux-redesign.md

## Goal
Initial velocity and acceleration sliders, a play/pause timeline; a moving object on a track plus linked s-t, v-t and a-t graphs using `v = u + at` and `s = ut + (1/2)at^2`. "What to notice": gradient of s-t is velocity, area under v-t is displacement. Links to the Grade 10 Physics motion worksheet.

## Done when
- [x] Values match the SUVAT equations at sample times (checked with node)
- [x] Animation respects `prefers-reduced-motion` (step instead of play)
- [x] Works at 375px; labelled controls
- [x] No em-dash, no filler; only the Touches files changed

## Gates (T1)
- G1 scope: diff only touches the paths above
- G2 `npm run build` and `npm run lint` pass
- G3 Skipped G3 (new tests): no test runner; lab formulas checked with `node` against hand-worked values
- G4 quick: open the lab at 1280 and 375 wide
- G8 commit format; G11 changelog after approval

## Feedback
Built 2026-12-08 (e9146f7): uses the worksheet notation v_f = v_i + at, s = v_i t + (1/2)at^2; values checked with node including a turning point (v_i 10, a -2 stops at t 5 s, s 25 m).
Not verified by agent: real phone (checked at 390px in a frame), keyboard-only walk, screen reader. G5 fresh-agent code review pending (not run: needs your OK to start a review agent). `npm run lint` reports 7 older errors in AA/AI lesson and practice files outside this task; changed files pass.
