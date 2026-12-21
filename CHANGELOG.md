# Changelog

Merges to `main` across all projects, newest first. Tags: `[Web]`. Format and rules: `Tasks/README.md`.

## 2026-12-21 [Web] G9 IGCSE: Equations with Fractions and Percentages sheet
- Owner: SNLRLONG · Task: none (small change) · Commit: see git log
- New practice sheet `/igcse/sheets/ch5-6-equations-fractions-percentages` (coursebook 5.2, 5.3, 6.1, 22.1): method and solved examples per skill, then practice: warm-up equations, equations with fractions, with percentages, both together, 12 word problems, spot the mistake and two (E) challenge sets. 58 parts with Check and Show Answer; Export PDF. Answers solved with sympy.
- Listed on the G9 IGCSE course page, `/practice` and search.
- Needs: none

## 2026-12-18 [Web] G9 IGCSE: Equations Practice sheet (Chapter 6.1)
- Owner: SNLRLONG · Task: none (small change) · Commit: see git log
- New practice sheet `/igcse/sheets/ch6-equations`: method, colour-coded solved examples and practice for two-step equations, unknowns on both sides, brackets, fractions ((E) algebraic fractions) and forming equations, then mixed exam-style practice (25 marks). 47 parts, each with Check and Show Answer; Export PDF. Answers checked with sympy.
- Listed on the G9 IGCSE course page, `/practice` and search. Answer check now accepts a degree sign.
- Needs: none

## 2026-12-15 [Web] G9 IGCSE revision sheet: colour step-by-step examples and Check answers
- Owner: SNLRLONG · Task: none (small change) · Commit: see git log
- Every worked example on `/igcse/sheets/ch5-6-revision` is now numbered steps with colour-coded maths and a colour key.
- Every practice part has an answer box with a Check button (web only; print and A4 keep the answer line). Checker in `src/lib/answer-check.ts`: numbers (fractions, mixed numbers, standard form, with form rules), algebra by numerical equivalence (factorised form required where asked), equations up to a multiple. Any paper part can opt in with `check`.
- Needs: none

## 2026-12-15 [Web] Herrington Grade 9: Chapters 5 and 6 Revision Pack
- Owner: SNLRLONG · Task: none (small change) · Commit: see git log
- New practice sheet `/igcse/sheets/ch5-6-revision` from the printed class pack: vocabulary, explanation, solved examples and practice for 5.1 to 5.4 and 6.1 to 6.3, then mixed exam-style practice (26 marks). Show Answer per part, Export PDF.
- Listed as a course-level worksheet on the G9 IGCSE course page (not under a chapter), `/practice` and search. New sheets: add a file in `src/lib/igcse-sheets/`.
- Needs: none

## 2026-12-09 [Web] New og:image (social share card)
- Owner: SNLRLONG · Task: none (small change) · Commit: f6a829c
- Share image for links (Open Graph and Twitter) now matches the home hero: light graph paper, sine and parabola, faint maths symbols, logo, homepage headline, a FormulaBox-style quadratic formula card, course chips (IB Diploma, AIA, IGCSE, Grade 10) and author.
- Uses Inter (subset, bundled in `src/app/_og/`) and KaTeX fonts.
- Needs: none

## 2026-12-09 [Web] Herrington Grade 9: weekly Student Pack pages (web + A4)
- Owner: SNLRLONG · Task: Tasks/5-done/Web-herrington-g9-pack.md · Commit: 8519d85 (PR #20)
- Week of 7 to 11 Dec 2026 Student Pack at `/igcse/packs/g9-2026-12-07`: cover, 5 lesson pages, Friday quiz and whole-pack view, built from `data.py` via `scripts/packs/export_pack.py`.
- Web mode is responsive with "Show answers" per practice set; A4 mode and Print (A4) give the PDF layout with writing boxes, a page per lesson and a "Page x of y" footer.
- Pack listed on the Herrington course page, `/practice` and search; student PDF download (answer key not published).
- Needs: none

## 2026-12-08 [Web] Herrington Grade 9 IGCSE: Chapter 1 lesson
- Owner: SNLRLONG · Task: Tasks/5-done/Web-herrington-ch1-lesson.md · Commit: e76e3fc
- New lesson `/igcse/chapter-1/lesson` (Review of number concepts): types of number; factors, multiples, HCF and LCM; squares, cubes and roots; order of operations; directed numbers. Original examples and practice with hidden solutions.
- Chapter 1 is now available on the course page with topic links and appears in search and Recently added.
- Needs: none

## 2026-12-08 [Web] Home hero backdrop, wider search, portfolio links
- Owner: SNLRLONG · Task: Tasks/5-done/Web-home-hero-backdrop.md · Commits: dda5891, 513c105
- Home hero: graph-paper grid, plotted sine and parabola, drifting maths symbols; cursor spotlight brightens the grid and the curves move with a slight parallax. Off on touch and under reduced motion.
- Navbar search trigger widened (288px lg, 320px xl) with placeholder text and `/` hint.
- Owner name links to the portfolio (`AUTHOR_URL`) in the footer, home About ("View my portfolio"), copyright page and author metadata.
- Needs: none

## 2026-12-08 [Web] Herrington Grade 9: coursebook chapters, citation and copyright page
- Owner: SNLRLONG · Task: Tasks/5-done/Web-herrington-units.md · Commit: 651eb72
- Grade 9 Cambridge IGCSE Mathematics now lists the 24 chapters of the Morrison & Hamshaw Core and Extended Coursebook (3rd ed.) with own summaries and 0580 syllabus areas.
- Course pages that follow a book show a citation and a "Reference and copyright" block.
- New `/copyright` page (educational use only, what is and is not taken, IB question credits, trademarks, non-affiliation); footer notice and link.
- Needs: none

## 2026-12-08 [Web] Herrington International School curriculum (Grade 9 Cambridge IGCSE Mathematics)
- Owner: SNLRLONG · Task: Tasks/5-done/Web-herrington-curriculum.md · Commits: c16334b, 20b4c87
- New curriculum Herrington International School with course Grade 9 Cambridge IGCSE Mathematics (0580, Core and Extended tracks, Morrison & Hamshaw coursebook 3rd ed.) at `/courses/herrington-g9-igcse-math` and `/curricula/herrington`; shows in course finder, browse, search and footer. Nothing removed.
- Course finder curriculum cards: 2 per row on small screens, 4 on large.
- Needs: none

## 2026-12-08 [Web] UX redesign: guided homepage, course finder and Simulation Lab
- Owner: SNLRLONG · Task: Web-ux-labs-hub, Web-ux-lab-trig, Web-ux-lab-motion, Web-ux-home, Web-ux-nav · Commits: a874668, 4339ad6, e9146f7, 1ecb5ea, de28efe
- New homepage: says what the site is for, three-step course finder (curriculum, grade and subject, course; shareable link and remembered choice), how a course is organised, About the teacher, Recently added cut to 3.
- New Simulation Lab `/labs`: quadratic graph explorer, unit circle and trig graphs, motion graphs (Grade 10 Physics), each with "What to notice" and links to its lesson.
- Menu now Courses, Practice, Labs, Formula sheets (no URL changed); curriculum pages use the course finder; sitemap lists the labs.
- Needs: none

## 2026-11-30 [Web] Multiplication and Division: Explain & Practice sheet
- Owner: SNLRLONG · Task: Web-aia-multiply-divide · Commit: 9905809
- New sheet `/review/aia/multiply-divide`: 7 topics (facts, powers of ten, written multiplication, short and long division, decimals, word problems), each with worked examples followed straight away by practice with writing space (78 marks).
- Review papers accept `layout: "interleaved"`: each explanation block is followed by its own questions, one topic per printed page.

## 2026-11-29 [Web] 3D Solids practice paper (AI SL review)
- Owner: SNLRLONG · Task: Web-solids-practice-2 · Commit: c26ad29
- New paper `/review/ai-sl/solids-practice-2`: 7 questions (70 marks) on cones, hemispheres, prisms, cuboid diagonals and angles, cylinders, pyramids, bowls and composite solids, with worked answers and seven diagrams.

## 2026-11-29 [Web] End of Semester practice paper 2 (AI SL review)
- Owner: SNLRLONG · Task: Web-end-semester-practice-2 · Commit: 41c6177
- New paper `/review/ai-sl/past-paper-end-of-semester-2`: 8 questions (72 marks), same structure as paper 1 with new scenarios (loan, savings, silo, lamp arm, islands, pyramid, garden), worked answers and six diagrams.

## 2026-11-28 [Web] End of Semester practice paper (AI SL review)
- Owner: SNLRLONG · Task: Web-end-semester-practice · Commit: c8b0ee6
- New paper `/review/ai-sl/past-paper-end-of-semester`: 8 questions (72 marks) on loans and savings, trigonometry, 3D solids and arc and sector, with worked answers, mark notes and six diagrams.

## 2026-11-20 [Web] Fractions: Explain & Practice sheet
- Owner: SNLRLONG · Task: Web-aia-fractions · Commit: 56d44ad
- New sheet with 13 explanation blocks (factors, multiples, primes, HCF, LCM, simplifying, operations, conversions) then practice with worked answers.

## 2026-11-18 [Web] AIA Grade 6 Arithmetic Operations: Explain & Practice sheet
- Owner: SNLRLONG · Task: Web-aia-g6-arithmetic · Commit: 98affd7
- New sheet `/review/aia/g6-arithmetic-operations`: 7 explanation blocks (operations, properties, BIDMAS, written methods, decimals, negatives, estimation) with worked examples, then 13 practice questions (75 marks) with worked answers.
- Review papers accept optional `explain` blocks, shown before the questions and in both PDF exports.

## 2026-11-17 [Web] UI audit: shadcn components, phone layout and maths fixes
- Owner: SNLRLONG · Task: Tasks/5-done/Web-ui-shadcn-audit.md
- Native dropdowns, dialogs, search inputs and show/hide blocks replaced with shadcn (Radix) components: filters, search palette (`/`, Ctrl+K), mobile menu and course "Units" sheets, Export PDF menu, FAQ, Reveal Solution.
- No page scrolls sideways on phones any more (lesson steps, long maths, worksheet labels); papers render `\[ \]` maths inside text (graph-theory Q5 showed raw LaTeX).
- Smaller fixes: navbar gap above papers, focus boxes inside components, clock emoji, "NOTswitch".
- Needs: `npm install` (new deps: radix-ui, cmdk, lucide-react, clsx, tailwind-merge, class-variance-authority, tw-animate-css).

## 2026-11-16 [Web] Multi-curriculum Techie Club site
- Owner: SNLRLONG · Tasks: Web-mc-catalog, -shell, -sidebar, -browse, -home, -materials, -search-reference, -qa · Commits: af2d4c5 to d215a6b
- Content model Curriculum, Course, Unit, Topic, Resource (`src/content`, `src/lib/catalog`, `Docs/architecture/content-model.md`); IB DP, AIA and Others.
- New learning home, /browse, /curricula, /courses, /practice, /reference, search; AA vs AI guide moved to /ib/aa-vs-ai; sitemap and robots.
- All 75 pre-migration URLs still work (route audit script).
- Needs: none

## 2026-11-16 [Web] Techie Club logo and new OG image
- Owner: SNLRLONG · Task: Web-brand-logo · Commit: c1f4046
- New logo (white "T" inside a light-blue "C" on a navy tile) as `LogoMark` in `src/components/ui/Logo.tsx`; shown in the navbar and footer.
- New favicon.ico, icon.svg and apple-icon.png generated from the same mark.
- OG image (also used for Twitter) now leads with the logo and wordmark.

## 2026-11-16 [Web] AIA Grade 6 and Grade 9 mathematics tests
- Owner: SNLRLONG · Task: Web-aia-tests-g6-g9 · Commit: 358504d
- New tests `/review/aia/g6-test-1` (no calculator, 60 min, 61 marks) and `/review/aia/g9-test-1` (calculator, 75 min, 69 marks), each with worked answers and Export PDF.
- Optional `PaperFrame` on review papers lets non-IB tests reuse `DataPaper`; IB AI papers unchanged.
- AIA Grade 6 and Grade 9 courses now available; tests listed on course pages, `/practice` and search.

## 2026-11-09 [Web] AI Unit 3 trigonometry in shapes, harder 3D sheet
- Owner: SNLRLONG · Task: Web-ai-u3-shapes-3d-paper (T-0066)
- New exercise sheet `/review/ai-sl/trig-shapes-3d` (session 33, 6 questions, 62 marks): tent prism, hexagonal prism, rhombus-based pyramid, cone from a sector, cuboid triangle, hexagonal gazebo roof.
- Six 3D diagrams designed in Figma, shipped as SVG in `public/review/`; linked from the shapes lesson.
- Not yet done: browser check of the paper and its Export PDF modes.

## 2026-11-09 [Web] AI Unit 3 trigonometry in shapes
- Owner: SNLRLONG · Tasks: Web-ai-u3-shapes-visuals, -lesson, -practice, -paper, -wrapup · Commit: 3f182e7, 00c0db9, 05f5373, 3dd6da9, f4ffb6d
- New lesson topic 4B "Trigonometry in Shapes" (5 formula groups, 6 inline-SVG diagrams, 7 worked examples, 5 practice blocks).
- Interactive practice id 9 (10 problems) and exportable exercise sheet `/review/ai-sl/trig-shapes` (52 marks, Figma-designed diagram on every question).
- Linked in sidebar, curriculum topic list and progress table.
- Not yet done: browser check of lesson, practice and paper; practice navigator lists id 9 last.

## 2026-10-18 [Web] UI consistency, A4/Web mode, docs sidebar
- Owner: SNLRLONG · Tasks: Web-display-mode, Web-docs-sidebar, Web-decolor-worksheets, Web-decolor-review, Web-neutral-shared-ui · Commit: dev
- `?mode=a4|web` display mode with Navbar toggle, on worksheets and review only; A4 mode is black/white portrait, chrome hidden.
- Left sidebar for units, lessons and practice on `/aa/**` and `/ai/**`.
- Neutral palette on worksheets, review papers, shared UI and home; colour kept for visuals only.
- Not yet done: colour clean-up inside lesson/practice pages (backlog), real print/PDF check, fresh-agent review (G5).

## 2026-10-18 [Web] A4 paper-only mode, topic sidebar, IB paper style
- Owner: SNLRLONG · Tasks: Web-a4-paper-mode, Web-sidebar-topics, Web-ib-style-worksheets, Web-ib-style-review · Commit: dev
- A4 mode now keeps the normal header/footer and renders only the paper (`.a4-paper`) as an A4 sheet; print outputs only the paper.
- No Show Answer controls in A4; only Print and Export.
- Sidebar lists lesson topics (anchor links, active topic highlighted); "Jump to topic" chip bar removed from lesson pages.
- Worksheets and review papers use IB paper layout (header block, instructions, numbered questions, `[Maximum mark: N]`, `(a)(b)` marks).
- Not yet done: real print/PDF preview, fresh-agent review (G5), mobile sidebar check.

## 2026-10-18 [Web] Review/worksheets: original look restored, IB format on A4 sheet only
- Owner: SNLRLONG · Tasks: Web-style-restore-review, Web-style-restore-worksheets · Commit: dev
- Web mode back to the original layout (navy hero, question cards) with only the extra colours removed; smaller type; one title on screen.
- IB header block and `[Maximum mark]` / `(a)(b)` marks show only on the A4 sheet and in print; Show Answer hidden in A4.
- Not yet done: real print preview, Export Question/Q&A check on worksheets, fresh-agent review (G5).

