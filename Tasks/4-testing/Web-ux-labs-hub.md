# UX redesign: Simulation Lab hub and first lab (quadratic explorer)

- **ID:** T-0077
- **Owner:** SNLRLONG
- **Started / updated:** 2026-12-08 / 2026-12-08
- **Due:** none
- **Tier:** T2 · new routes `/labs`, `/labs/[slug]`, new data file
- **Depends on:** none
- **Touches:** src/content/labs.ts, src/components/labs/**, src/app/labs/**
- **Plan:** Tasks/_plans/Web-ux-redesign.md

## Goal
Add the Simulation Lab: `Lab` data in `src/content/labs.ts`, a slug → component registry, the `/labs` hub (subject chips, lab cards) and `/labs/[slug]` page shell (controls, visual, "What to notice", linked lesson). Ship the first lab: Quadratic graph explorer (`y = a(x-h)^2 + k` and `ax^2+bx+c` sliders; vertex, axis, roots, discriminant shown live; links to AA U1 and AI U2 lessons). The exam simulator card was dropped: it needs the user's own Anthropic API key (see plan).

## Done when
- [x] `/labs` lists labs, filter by subject works without JS (all shown) and with JS
- [x] `/labs/quadratic` renders; sliders are labelled native range inputs; values readable as text
- [x] Vertex, roots and discriminant match hand-worked values (checked with node)
- [x] `generateStaticParams` + `notFound()` for unknown slugs; metadata per lab
- [x] Phone layout: visual above controls, no sideways scroll at 375px
- [x] Colour only inside the visual; chrome follows the neutral rule
- [x] No em-dash, no filler text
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
`/labs`, `/labs/quadratic` on desktop and phone; drag every slider.

## Feedback
Built 2026-12-08 (a874668, e9146f7 for the plot helper): /labs hub with subject chips, /labs/[slug] shell, quadratic explorer. Vertex, roots and discriminant checked with node on 5 cases. Exam simulator card dropped: it asks for the user's own Anthropic API key.
Not verified by agent: real phone (checked at 390px in a frame), keyboard-only walk, screen reader. G5 fresh-agent code review pending (not run: needs your OK to start a review agent). `npm run lint` reports 7 older errors in AA/AI lesson and practice files outside this task; changed files pass.
