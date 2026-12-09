// Weekly Student Packs: Herrington Grade 9 IGCSE (/igcse/packs) and AIA Grade 6 (/aia/packs).
// Each JSON file is generated from data.py (scripts/packs/export_pack.py); add a pack by exporting
// it and listing it in RAW below. The pack's `course` (default igcse) picks its route and labels.
import type { Pack, PackCourseKey } from "./types";
import g9_2026_12_07 from "@/content/herrington/packs/g9-2026-12-07.json";
import g9_foundation_2026_12_07 from "@/content/herrington/packs/g9-foundation-2026-12-07.json";
import g6_2026_12_07 from "@/content/aia/packs/g6-2026-12-07.json";

export type { Pack, PackCourseKey } from "./types";

const RAW: unknown[] = [g9_2026_12_07, g9_foundation_2026_12_07, g6_2026_12_07];

/** Official print PDFs (student copy only; answer keys stay off the site). */
const PDF: Record<string, string> = {
  "g9-2026-12-07": "/packs/G9-Student-Pack-2026-12-07.pdf",
  "g9-foundation-2026-12-07": "/packs/G9-Foundation-Student-Pack-2026-12-07.pdf",
  "g6-2026-12-07": "/packs/G6-Student-Pack-2026-12-07.pdf",
};

export type PackCourse = {
  /** Route of the pack list; a pack lives at base/<id> */
  base: string;
  /** Course page and its title (breadcrumb) */
  courseHref: string;
  courseTitle: string;
  /** Print footer and page titles, e.g. "IGCSE Mathematics 0580" */
  label: string;
  /** Core / Extended tags and coursebook section refs */
  tiers: boolean;
};

export const PACK_COURSES: Record<PackCourseKey, PackCourse> = {
  igcse: {
    base: "/igcse/packs",
    courseHref: "/courses/herrington-g9-igcse-math",
    courseTitle: "Grade 9 Cambridge IGCSE Mathematics",
    label: "IGCSE Mathematics 0580",
    tiers: true,
  },
  "aia-g6": {
    base: "/aia/packs",
    courseHref: "/courses/aia-g6-math",
    courseTitle: "Grade 6 Mathematics",
    label: "Grade 6 Mathematics",
    tiers: false,
  },
};

export const packCourse = (p: Pack): PackCourse => PACK_COURSES[p.course ?? "igcse"];

/** "Foundation Pack" or "Student Pack" */
export const packKind = (p: Pack) => (p.tier === "foundation" ? "Foundation Pack" : "Student Pack");

const ACCENTS = new Set(["blue", "teal", "amber", "purple", "pink"]);

/** Fails the build with a list of problems if a pack file does not match the expected shape. */
function assertPack(p: Pack): Pack {
  const errors: string[] = [];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.weekStart)) errors.push(`weekStart "${p.weekStart}" is not YYYY-MM-DD`);
  if (!Array.isArray(p.lessons) || p.lessons.length === 0) errors.push("no lessons");
  p.lessons?.forEach((l, i) => {
    if (l.n !== i + 1) errors.push(`lesson ${i + 1}: n is ${l.n}`);
    if (!ACCENTS.has(l.accent)) errors.push(`lesson ${l.n}: unknown accent "${l.accent}"`);
    l.sets.forEach((s) => {
      if (![1, 2, 3, 4].includes(s.cols)) errors.push(`set ${s.code}: cols ${s.cols}`);
      if (s.items.length === 0) errors.push(`set ${s.code}: no questions`);
    });
    l.repeat.forEach((r) => {
      if (r.rounds.length !== 3) errors.push(`lesson ${l.n} repeat "${r.skill}": ${r.rounds.length} rounds, expected 3`);
    });
    if (l.repeatLay && l.repeatLay.length !== l.repeat.length) errors.push(`lesson ${l.n}: repeatLay rows do not match repeat rows`);
    l.games?.forEach((g) => {
      if (g.kind === "code") {
        const key = new Map(g.key.map((k) => [k.a, k.c]));
        const letters = g.message.replace(/ /g, "");
        if (letters.length !== g.items.length) errors.push(`lesson ${l.n} code breaker: ${g.items.length} questions, ${letters.length} letters`);
        g.items.forEach((it, i) => {
          if (key.get(it.a) !== letters[i]) errors.push(`lesson ${l.n} code breaker Q${i + 1}: answer ${it.a} is not "${letters[i]}" in the key`);
        });
      }
    });
  });
  const core = p.quiz.filter((q) => !q.ext).reduce((t, q) => t + q.m, 0);
  if (core !== p.coreTotal) errors.push(`quiz Core marks add to ${core}, coreTotal says ${p.coreTotal}`);
  if (errors.length) throw new Error(`Pack "${p.id}" is invalid:\n- ${errors.join("\n- ")}`);
  return p;
}

export const packs: Pack[] = (RAW as Pack[]).map((p) => ({ ...assertPack(p), pdf: PDF[p.id] })).sort((a, b) => b.weekStart.localeCompare(a.weekStart));

export function getPack(id: string, course?: PackCourseKey): Pack | undefined {
  return packs.find((p) => p.id === id && (!course || (p.course ?? "igcse") === course));
}

export const packsFor = (course: PackCourseKey) => packs.filter((p) => (p.course ?? "igcse") === course);

export const packHref = (id: string) => {
  const p = packs.find((x) => x.id === id);
  return `${p ? packCourse(p).base : PACK_COURSES.igcse.base}/${id}`;
};
export const PART_ALL = "all";
export const PART_QUIZ = "quiz";
export const PART_GAMES = "games";
export const PART_WARMUP = "warm-up";
export const lessonPart = (n: number) => `lesson-${n}`;

export const hasGames = (p: Pack) => p.lessons.some((l) => (l.games?.length ?? 0) > 0);

/** Every printable part of a pack: warm-up (Grade 6), lesson-1..n, games (when the pack has any), quiz, all. */
export function packParts(p: Pack): string[] {
  return [
    ...(p.warmup?.length ? [PART_WARMUP] : []),
    ...p.lessons.map((l) => lessonPart(l.n)),
    ...(hasGames(p) ? [PART_GAMES] : []),
    PART_QUIZ,
    PART_ALL,
  ];
}

/** Anchor id of a game inside its lesson, e.g. lesson-1-code-breaker. */
export const gameId = (lessonN: number, title: string) =>
  `lesson-${lessonN}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

/** Practice questions across all lessons (sets only) */
export function packQuestionCount(p: Pack): number {
  return p.lessons.reduce((t, l) => t + l.sets.reduce((u, s) => u + s.items.length, 0), 0);
}
