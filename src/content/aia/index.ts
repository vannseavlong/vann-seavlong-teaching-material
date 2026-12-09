// AIA content. Add units to a course and resources below as materials are written.
import type { ContentPack, Resource } from "@/lib/catalog/types";
import { aiaTests } from "@/lib/aia-tests";
import { paperMarks } from "@/lib/ai-review-papers/types";
import { hasGames, packHref, packQuestionCount, packsFor } from "@/lib/packs";

export const AIA = "aia";

const testResources: Resource[] = aiaTests.map(({ courseId, addedOn, calculator, kind = "test", paper }) => ({
  id: `aia-${paper.slug}`,
  kind,
  title: paper.title,
  description: kind === "worksheet" ? `${paper.subtitle}: key ideas, worked examples and practice.` : `${paper.topic}.`,
  courseId,
  href: `/review/aia/${paper.slug}`,
  status: "available",
  marks: paperMarks(paper),
  questionCount: paper.questions.length,
  durationMinutes: paper.minutes,
  calculator,
  hasAnswers: true,
  printable: true,
  addedOn,
}));

/** Date each weekly pack went live (drives "Recently added"); falls back to the week start. */
const PACK_ADDED: Record<string, string> = { "g6-2026-12-07": "2026-12-09" };

/** Grade 6 weekly Student Packs (src/lib/packs, course "aia-g6"). */
const g6Packs: Resource[] = packsFor("aia-g6").map((p) => ({
  id: `aia-g6-pack-${p.weekStart}`,
  kind: "worksheet",
  title: `Student Pack: ${p.title} (${p.week})`,
  description: `Warm-up check, ${p.lessons.length} daily lessons with key ideas, worked examples, practice sets${hasGames(p) ? ", a code breaker game in every lesson" : ""}, challenges, repeat practice and homework, plus a Friday quiz.`,
  courseId: "aia-g6-math",
  href: packHref(p.id),
  status: "available",
  hasAnswers: true,
  printable: true,
  calculator: false,
  questionCount: packQuestionCount(p),
  addedOn: PACK_ADDED[p.id] ?? p.weekStart,
}));

const aia: ContentPack = {
  curricula: [
    {
      id: AIA,
      name: "AIA",
      shortName: "AIA",
      description: "Mathematics for Grade 6 and Grade 9.",
      order: 2,
    },
  ],
  levels: [
    { id: "aia-grade-6", curriculumId: AIA, name: "Grade 6", order: 6 },
    { id: "aia-grade-9", curriculumId: AIA, name: "Grade 9", order: 9 },
  ],
  courses: [
    {
      id: "aia-g6-math",
      curriculumId: AIA,
      subjectId: "mathematics",
      levelIds: ["aia-grade-6"],
      title: "Grade 6 Mathematics",
      shortTitle: "G6 Maths",
      description: "Lessons and practice for AIA Grade 6 Mathematics.",
      href: "/courses/aia-g6-math",
      units: [],
      status: "available",
    },
    {
      id: "aia-g9-math",
      curriculumId: AIA,
      subjectId: "mathematics",
      levelIds: ["aia-grade-9"],
      title: "Grade 9 Mathematics",
      shortTitle: "G9 Maths",
      description: "Lessons and practice for AIA Grade 9 Mathematics.",
      href: "/courses/aia-g9-math",
      units: [],
      status: "available",
    },
  ],
  resources: [...testResources, ...g6Packs],
};

export default aia;
