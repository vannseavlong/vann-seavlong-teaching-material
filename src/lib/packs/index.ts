// Weekly Student Packs for Herrington Grade 9 IGCSE. Each JSON file is generated from data.py
// (scripts/packs/export_pack.py); add a pack by exporting it and listing it in RAW below.
import type { Pack } from "./types";
import g9_2026_12_07 from "@/content/herrington/packs/g9-2026-12-07.json";

export type { Pack } from "./types";

const RAW: unknown[] = [g9_2026_12_07];

/** Official print PDFs (student copy only; answer keys stay off the site). */
const PDF: Record<string, string> = { "g9-2026-12-07": "/packs/G9-Student-Pack-2026-12-07.pdf" };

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
  });
  const core = p.quiz.filter((q) => !q.ext).reduce((t, q) => t + q.m, 0);
  if (core !== p.coreTotal) errors.push(`quiz Core marks add to ${core}, coreTotal says ${p.coreTotal}`);
  if (errors.length) throw new Error(`Pack "${p.id}" is invalid:\n- ${errors.join("\n- ")}`);
  return p;
}

export const packs: Pack[] = (RAW as Pack[]).map((p) => ({ ...assertPack(p), pdf: PDF[p.id] })).sort((a, b) => b.weekStart.localeCompare(a.weekStart));

export function getPack(id: string): Pack | undefined {
  return packs.find((p) => p.id === id);
}

export const PACKS_BASE = "/igcse/packs";
export const packHref = (id: string) => `${PACKS_BASE}/${id}`;
export const PART_ALL = "all";
export const PART_QUIZ = "quiz";
export const lessonPart = (n: number) => `lesson-${n}`;

/** Every printable part of a pack: lesson-1..n, quiz, all. */
export function packParts(p: Pack): string[] {
  return [...p.lessons.map((l) => lessonPart(l.n)), PART_QUIZ, PART_ALL];
}

/** Practice questions across all lessons (sets only) */
export function packQuestionCount(p: Pack): number {
  return p.lessons.reduce((t, l) => t + l.sets.reduce((u, s) => u + s.items.length, 0), 0);
}
