// Weekly Student Pack, exported from data.py by scripts/packs/export_pack.py.
// Rich text fields use $inline maths$, **bold** and \$ for a dollar sign. Fields ending in Tex are bare KaTeX.

export type PackQA = { q: string; a: string; /** writing height hint (mm, PDF units) */ h?: number };

export type PackIdea = { term: string; meaning: string; exampleTex: string };
export type PackTip = { title: string; text: string };

export type PackExample = { sec: string; title: string; q: string; steps: string[]; ans: string; ext: boolean };

export type PackSet = {
  code: string;
  title: string;
  sec: string;
  ext: boolean;
  /** Columns on the A4 page */
  cols: number;
  /** Writing height per question (mm, PDF units) */
  h: number;
  intro: string | null;
  /** Interaction kind for later phases (classify, factor-tree, expand...); null = typed answer */
  kind: string | null;
  items: PackQA[];
};

export type PackChallenge = { title: string; sec: string; stem: string; versions: PackQA[] };

export type PackRepeat = { skill: string; rounds: { qTex: string; aTex: string }[] };

export type Accent = "blue" | "teal" | "amber" | "purple" | "pink";

export type PackLesson = {
  n: number;
  day: string;
  date: string;
  accent: Accent;
  title: string;
  chapter: string;
  secs: string;
  secnames: string;
  objective: string;
  ideas: PackIdea[];
  tips: PackTip[];
  examples: PackExample[];
  sets: PackSet[];
  challenges: PackChallenge[];
  repeat: PackRepeat[];
  homework: PackQA[];
};

export type PackQuizQuestion = { sec: string; m: number; h: number; q: string; a: string; ext: boolean };

export type Pack = {
  id: string;
  /** YYYY-MM-DD, Monday of the week */
  weekStart: string;
  week: string;
  title: string;
  chapters: number[];
  quizMinutes: number;
  coreTotal: number;
  extTotal: number;
  lessons: PackLesson[];
  quiz: PackQuizQuestion[];
  /** Student PDF under public/, set in src/lib/packs/index.ts (not part of the export) */
  pdf?: string;
};
