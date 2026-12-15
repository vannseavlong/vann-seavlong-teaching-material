// Herrington International School (Phnom Penh, Cambridge pathway). Grade 9 follows Cambridge IGCSE Mathematics (0580).
// Chapters follow the order and titles of the coursebook cited in `source`. Unit descriptions are our own words;
// never copy the book's text, examples or exercises. Contents checked against a retailer listing of the
// 3rd edition (publisher site blocks automated reading): verify against the printed contents page.
// To add a chapter lesson: build src/app/igcse/chapter-N/lesson/ and add its topics to CHAPTER_LESSON_TOPICS.
import type { ContentPack, Resource, Unit } from "@/lib/catalog/types";
import { hasGames, packHref, packQuestionCount, packsFor } from "@/lib/packs";
import { igcseSheets, sheetHref } from "@/lib/igcse-sheets";
import { paperMarks } from "@/lib/ai-review-papers/types";

export const HERRINGTON = "herrington";
const COURSE_ID = "herrington-g9-igcse-math";
export const IGCSE_COURSE_HREF = `/courses/${COURSE_ID}`;

/** Written lessons: chapter number → [section anchor, topic title]. The lesson page renders these anchors. */
export const CHAPTER_LESSON_TOPICS: Record<number, [string, string][]> = {
  1: [
    ["types-of-number", "Types of number"],
    ["factors-multiples", "Factors, multiples, HCF and LCM"],
    ["powers-roots", "Squares, cubes and roots"],
    ["order-of-operations", "Order of operations"],
    ["directed-numbers", "Directed numbers and ordering"],
  ],
};

/** Date each chapter lesson went live (drives "Recently added") */
const LESSON_ADDED: Record<number, string> = { 1: "2026-12-08" };

const lessonHref = (n: number) => `/igcse/chapter-${n}/lesson`;

/** [title (coursebook chapter title), our summary of what the chapter covers, 0580 syllabus area] */
const CHAPTERS: [string, string, string][] = [
  ["Review of number concepts", "Types of number, multiples and factors, primes, squares, cubes and roots, order of operations, directed numbers.", "Number"],
  ["Making sense of algebra", "Writing expressions with letters, substitution, simplifying, expanding brackets and the laws of indices.", "Algebra and graphs"],
  ["Lines, angles and shapes", "Angle facts for lines, triangles, quadrilaterals and polygons, parallel lines, circle vocabulary and constructions.", "Geometry"],
  ["Collecting, organising and displaying data", "Types of data, frequency tables, bar charts, pie charts, pictograms and stem-and-leaf diagrams.", "Statistics"],
  ["Fractions, percentages and standard form", "Operations with fractions and decimals, percentage change, standard form and estimation.", "Number"],
  ["Equations, factors and formulae", "Solving linear equations, factorising by common factors and changing the subject of a formula.", "Algebra and graphs"],
  ["Perimeter, area and volume", "Perimeter and area of 2D shapes, circles, arcs and sectors, surface area and volume of solids.", "Mensuration"],
  ["Introduction to probability", "Probability scale, theoretical and experimental probability, relative frequency, complementary events.", "Probability"],
  ["Sequences, surds and sets", "Term-to-term and nth-term rules, simplifying surds, set notation and Venn diagrams.", "Number; Algebra and graphs"],
  ["Straight lines and quadratic equations", "Gradient, y = mx + c, midpoint and length of a segment, expanding and factorising quadratics.", "Coordinate geometry; Algebra and graphs"],
  ["Pythagoras' theorem and similar shapes", "Pythagoras' theorem in 2D, similar triangles and shapes, congruence, area and volume scale factors.", "Geometry; Trigonometry"],
  ["Averages and measures of spread", "Mean, median, mode and range, averages from frequency tables, quartiles and interquartile range.", "Statistics"],
  ["Understanding measurement", "Metric unit conversions, time, upper and lower bounds, conversion graphs and currency exchange.", "Number"],
  ["Further solving of equations and inequalities", "Simultaneous linear equations, linear inequalities on a number line, regions on a graph, solving quadratics.", "Algebra and graphs"],
  ["Scale drawings, bearings and trigonometry", "Scale drawings, three-figure bearings, sine, cosine and tangent ratios, sine and cosine rules.", "Trigonometry"],
  ["Scatter diagrams and correlation", "Plotting bivariate data, types of correlation, lines of best fit and their use for estimates.", "Statistics"],
  ["Managing money", "Earnings and deductions, simple and compound interest, profit and loss, discounts.", "Number"],
  ["Curved graphs", "Graphs of quadratic, reciprocal, cubic and exponential functions, solving equations graphically, gradients of curves.", "Algebra and graphs"],
  ["Symmetry", "Line and rotational symmetry in 2D and 3D, circle symmetry properties and angle properties of circles.", "Geometry"],
  ["Histograms and cumulative frequency diagrams", "Grouped data, histograms with unequal class widths, cumulative frequency curves, median and quartile estimates.", "Statistics"],
  ["Ratio, rate and proportion", "Sharing in a ratio, rates and speed, direct and inverse proportion, increasing and decreasing by a ratio.", "Number; Algebra and graphs"],
  ["More equations, formulae and functions", "Algebraic fractions, harder rearranging, function notation, composite and inverse functions.", "Algebra and graphs"],
  ["Transformations and vectors", "Reflection, rotation, translation and enlargement, column vectors, vector arithmetic and magnitude.", "Transformations and vectors"],
  ["Probability using tree diagrams and Venn diagrams", "Combined events, tree diagrams, Venn diagrams, conditional probability.", "Probability"],
];

const units: Unit[] = CHAPTERS.map(([title, summary, area], i) => {
  const n = i + 1;
  const topics = CHAPTER_LESSON_TOPICS[n] ?? [];
  return {
    id: `chapter-${n}`,
    number: n,
    title,
    description: `${summary} Syllabus area: ${area}.`,
    topics: topics.map(([id, t]) => ({ id, title: t, href: `${lessonHref(n)}#${id}` })),
    status: topics.length > 0 || igcseSheets.some((s) => s.chapters.includes(n)) ? "available" : "coming-soon",
  };
});

const lessons: Resource[] = Object.keys(CHAPTER_LESSON_TOPICS).map((k) => {
  const n = Number(k);
  return {
    id: `herrington-g9-ch${n}-lesson`,
    kind: "lesson",
    title: `Chapter ${n} ${CHAPTERS[n - 1][0]}: Lesson`,
    description: CHAPTERS[n - 1][1],
    courseId: COURSE_ID,
    unitId: `chapter-${n}`,
    topicIds: CHAPTER_LESSON_TOPICS[n].map(([id]) => id),
    href: lessonHref(n),
    status: "available",
    hasAnswers: true,
    addedOn: LESSON_ADDED[n] ?? "2026-12-08",
  };
});

/** Date each weekly pack went live (drives "Recently added"); falls back to the week start. */
const PACK_ADDED: Record<string, string> = { "g9-2026-12-07": "2026-12-09", "g9-foundation-2026-12-07": "2026-12-09" };

/** Weekly Student Packs (src/lib/packs): one resource per week, filed under its first chapter. */
const weeklyPacks: Resource[] = packsFor("igcse").map((p) => ({
  id: `herrington-g9-pack-${p.weekStart}${p.tier ? `-${p.tier}` : ""}`,
  kind: "worksheet",
  title: `${p.tier === "foundation" ? "Foundation Pack" : "Student Pack"}: ${p.title} (${p.week})`,
  description: `Chapters ${p.chapters.join(" and ")}. ${p.lessons.length} daily lessons with key ideas, worked examples, practice sets${hasGames(p) ? ", playable games (code breaker, times-table grid, magic squares)" : ""}, challenges, repeat practice and homework, plus a Friday quiz.`,
  courseId: COURSE_ID,
  unitId: `chapter-${p.chapters[0]}`,
  href: packHref(p.id),
  status: "available",
  hasAnswers: true,
  printable: true,
  calculator: false,
  questionCount: packQuestionCount(p),
  addedOn: PACK_ADDED[p.id] ?? p.weekStart,
}));

/** Practice sheets (src/lib/igcse-sheets), filed under their first chapter. */
const sheets: Resource[] = igcseSheets.map(({ chapters, addedOn, calculator, paper }) => ({
  id: `herrington-g9-${paper.slug}`,
  kind: "worksheet",
  title: paper.title,
  description: `Chapters ${chapters.join(" and ")}: key vocabulary, explanations, solved examples and practice for each section, then mixed exam-style practice.`,
  courseId: COURSE_ID,
  unitId: `chapter-${chapters[0]}`,
  href: sheetHref(paper.slug),
  status: "available",
  marks: paperMarks(paper),
  questionCount: paper.questions.length,
  durationMinutes: paper.minutes,
  calculator,
  hasAnswers: true,
  printable: true,
  addedOn,
}));

const herrington: ContentPack = {
  curricula: [
    {
      id: HERRINGTON,
      name: "Herrington International School",
      shortName: "Herrington",
      description: "Cambridge IGCSE Mathematics (0580), Core and Extended, for Grade 9.",
      order: 3,
    },
  ],
  levels: [{ id: "herrington-grade-9", curriculumId: HERRINGTON, name: "Grade 9", order: 9 }],
  courses: [
    {
      id: COURSE_ID,
      curriculumId: HERRINGTON,
      subjectId: "mathematics",
      levelIds: ["herrington-grade-9"],
      title: "Grade 9 Cambridge IGCSE Mathematics",
      shortTitle: "G9 IGCSE Maths",
      description: "Cambridge IGCSE Mathematics (0580) Core and Extended. Chapters follow the order of the coursebook used in class, so you can match each lesson to your book.",
      href: IGCSE_COURSE_HREF,
      unitLabel: "Chapter",
      tracks: [
        { id: "core", label: "Core" },
        { id: "extended", label: "Extended" },
      ],
      source: {
        title: "Cambridge IGCSE Mathematics Core and Extended Coursebook",
        authors: ["Karen Morrison", "Nick Hamshaw"],
        edition: "3rd edition",
        publisher: "Cambridge University Press",
        year: 2023,
        isbn: "9781009297912",
        syllabus: "Cambridge IGCSE Mathematics 0580",
        used: "Chapter titles and their order",
      },
      units,
      status: "available",
    },
  ],
  resources: [...lessons, ...weeklyPacks, ...sheets],
};

export default herrington;
