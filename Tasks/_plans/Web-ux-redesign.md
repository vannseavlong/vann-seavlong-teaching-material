# Plan: UX redesign (guided home, course finder, Simulation Lab)

## Goal
A student (or the owner) who lands on the site knows within five seconds what it is, who made it, and how to reach their own course in three clicks: **curriculum → grade / subject → course**. Materials stop appearing as one mixed list. A new **Simulation Lab** adds interactive visual tools linked to the courses.

Owner's brief (2026-12-08): "Walking in feels like a random library." Wants: a homepage that says what the site is for, a short note about the teacher, the curricula listed as choices, then a grade/subject choice, and (nice to have) simulations.

## Audit (what causes the "random library" feeling)
| Finding | Where |
|---|---|
| Home is a text list of every course in every curriculum, with a "Recently added" column of papers beside it. Nothing says what the site is or who wrote it. | `src/app/page.tsx` |
| The navbar sorts by material type (Browse, Practice, Reference), so a student must know the kind of material before knowing the course. | `src/components/layout/Navbar.tsx` |
| Curriculum chips on home show all curricula at once by default ("All"); the grade step is only a small caps label. | `src/components/home-learn/CurriculumPicker.tsx` |
| `/browse` repeats the home list with three selects; `/curricula/[c]` repeats it again. Three screens, same list. | `src/app/browse`, `src/app/curricula/[curriculum]` |
| Every page uses the same grey text rows, so home, browse, curriculum and materials look alike. | `CourseRow`, `ResourceRow` |
| A standalone exam simulator exists but nothing links to it. | `public/ib-exam-simulator.html` |

The data model (`src/lib/catalog`, `src/content/*`) is sound and is **reused unchanged**: curriculum, levels (grades), subjects and courses already exist as data.

## Flow (student)
| Step | Screen | State |
|---|---|---|
| Land on `/`: hero says what the site is, two buttons "Find my course" and "Open the Simulation Lab" | Home | change |
| Step 1: pick a curriculum card (IB Diploma, AIA, Other courses); each card shows its grades and course count | Home, Course finder | new |
| Step 2: pick a grade chip, then (if more than one) a subject chip | Course finder | new |
| Step 3: course cards for that choice; each shows grade, units, materials, "Open course" | Course finder | new |
| The choice is kept in the URL (`/?curriculum=ib-dp&grade=ib-dp-grade-11#find`) so a teacher can share it; last choice also remembered in `localStorage` | Course finder | new |
| Open course page: units, lessons, practice (unchanged) | `/aa`, `/ai`, `/courses/[c]` | exists |
| See "How each course is organised": Lesson → Practice → Revision papers | Home | new |
| Open the Simulation Lab: lab cards filtered by subject; each lab says which course and unit it supports | `/labs` | new |
| Use a lab: sliders and a live graph or diagram, a short "What to notice" list, a link back to the lesson | `/labs/[slug]` | new |
| Read "About the teacher" | Home section `#about` | new |
| Search and Practice hub stay as they are | `/search`, `/practice` | exists |

## Screens and states

### Home `/` (wireframe)
```
[Navbar: Techie Club | Courses  Practice  Labs  Formula sheets | Search]

HERO (light, no gradient)
  Maths and science lessons, practice and revision papers
  for IB Diploma, AIA and Grade 10 students.
  [Find my course]  [Open the Simulation Lab]
  3 curricula · 8 courses · 90+ materials          (numbers from catalog)

FIND YOUR COURSE  (#find)
  1 Choose your curriculum
    [ IB Diploma      ] [ AIA            ] [ Other courses   ]
    [ Grade 11        ] [ Grades 6, 9    ] [ Grade 10, any   ]
    [ 2 courses       ] [ 2 courses      ] [ 4 courses       ]
  2 Choose your grade        (Grade 11)  (chips; hidden until step 1)
    Subject (only when >1)   (Maths) (Physics) (Chemistry)
  3 Your courses
    [Course card] [Course card]   -> Open course

HOW EACH COURSE IS ORGANISED
  1 Lesson  ->  2 Practice (check answers with a key)  ->  3 Revision papers (print or export PDF)

SIMULATION LAB   (3 lab cards)                       See all labs

ABOUT THE TEACHER (#about)
  [initials avatar]  VANN Seavlong
  2 to 3 lines: what is taught, to whom, why the site exists.

RECENTLY ADDED  (3 items, one line each)              All materials
[Footer]
```
States: no JS → all three steps render server side with the stored/URL default (IB Diploma, its first grade), so the page is never blank. A curriculum with no courses shows "Courses for this curriculum are coming soon". Grade with one subject hides the subject row.

### `/curricula/[curriculum]`
Becomes the same finder starting at step 2 (curriculum preselected), so "IB Diploma" from the footer lands in the same place as on home.

### `/browse`
Stays (URL unchanged) as the "all courses with filters" view. The nav label "Courses" points to `/browse` so its active state works; the `/browse` header gains a one-line link "New here? Use the course finder" to `/#find`.

### `/labs` and `/labs/[slug]`
Hub: subject filter chips (All, Maths, Physics), grid of lab cards (name, one line, course/unit tags). Lab page: controls left (sliders, numeric readouts), visual right (SVG), "What to notice" list, "Linked lesson" link. On phones the visual sits above the controls. Colour is allowed inside the visual (CLAUDE.md neutral rule: colour reserved for visuals). Keyboard: every slider is a native `<input type="range">` with a label; values shown as text for screen readers.

## Data
- `src/content/labs.ts` (new): `Lab = { slug, title, summary, subjectId, courseIds, tags, notice, links, externalHref?, addedOn }`. Lab views registered in `src/components/labs/registry.tsx` by slug. No backend.
- About text: `AUTHOR_BIO` and `AUTHOR_ROLE` in `src/lib/site.ts` (one place, owner edits).
- Catalog selectors reused: `curricula`, `levelsFor`, `listCourses`, `listResources`, `recentlyAdded`.

## Gaps and decisions
| Gap | Decision and why |
|---|---|
| No design frames | Build from this wireframe and the neutral palette contract in `Web-ui-consistency.md` (white / slate-50 surfaces, slate-200 lines, one accent). Cards on home get a little more weight (border + hover) than list rows, so home stops looking like browse. |
| No bio text exists | Draft from facts on the site (courses taught, curricula). Owner edits `src/lib/site.ts`. No photo: an initials avatar until the owner supplies one. |
| Three screens repeat the same list | Home and `/curricula/[c]` share one `CourseFinder` component; `/browse` stays as the filter view. |
| Exam simulator in `public/` is unlinked | Not listed (decided while building, 2026-12-08): it asks each user for their own Anthropic API key, so students without one hit a dead end. Owner decides later. |
| Which labs first | Tie each to taught content: Quadratic graph explorer (AA U1, AI U2), Unit circle and trig graphs (AA U3, AI U3), Motion graphs (G10 Physics). |
| Navbar "Browse" vs "Courses" | Rename the label to "Courses" (URL `/browse` unchanged), add "Labs", rename "Reference" to "Formula sheets" (what students call it). |
| No test runner (G3) | Same as earlier plans: `assertCatalog()` at build plus user test. Lab maths (vertex, intercepts, motion equations) is computed in pure functions and checked with `node` during build of the task. |

## Open questions (with recommendation; planning did not stop for them)
1. **About text:** use the draft (recommended) and the owner edits it later, or the owner sends their own text first?
2. **Photo:** initials avatar now (recommended), photo later at `public/about.jpg`.
3. **First three labs:** quadratic explorer, unit circle, motion graphs (recommended). Swap any for another topic the owner teaches soon.
4. **Recently added on home:** keep, but only 3 items at the bottom (recommended).

## Task breakdown
| # | Task | ID | Depends on | Group | Tier | Size |
|---|---|---|---|---|---|---|
| 1 | Web-ux-labs-hub: lab data, registry, `/labs`, `/labs/[slug]`, Quadratic explorer lab | T-0077 | none | A | T2 | M |
| 2 | Web-ux-home: hero, CourseFinder (3 steps, URL + storage), how-it-works, labs teaser, About, slim recently added | T-0078 | 1 (reads `labs.ts`) | B | T2 | M |
| 3 | Web-ux-lab-trig: Unit circle and trig graphs lab | T-0079 | 1 | B | T1 | S |
| 4 | Web-ux-lab-motion: Motion graphs lab (s-t, v-t, a-t) | T-0080 | 1 | B | T1 | S |
| 5 | Web-ux-nav: navbar labels and Labs link, footer (About, Labs), `/curricula/[c]` on CourseFinder, `/browse` finder link | T-0081 | 1, 2 | C | T2 | S |

Group B runs in parallel: each lab task touches only its own component file plus one line in `labs.ts` and `registry.tsx`, so 3 and 4 append one entry each (sequenced commits, no rewrites). Group C is last because it reuses `CourseFinder`.

## Out of scope
Accounts, progress tracking, saving lab state, new lesson content, course page redesign, decolouring lesson pages (T-0001), dark mode. More labs go to `Tasks/1-backlog/Web-ux-labs-more.md`.
