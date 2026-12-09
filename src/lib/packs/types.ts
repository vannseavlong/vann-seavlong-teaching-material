// Weekly Student Pack, exported from data.py by scripts/packs/export_pack.py.
// Rich text fields use $inline maths$, **bold** and \$ for a dollar sign. Fields ending in Tex are bare KaTeX.

export type PackQA = {
  q: string;
  a: string;
  /** writing height hint (mm, PDF units) */
  h?: number;
  /** Blank column layout (SVG from layouts.py) printed in the box instead of free space; A4 only */
  lay?: string;
  /** No answer line under the layout */
  noline?: boolean;
};

export type PackIdea = { term: string; meaning: string; exampleTex: string };
export type PackTip = { title: string; text: string };

export type PackExample = {
  sec: string;
  title: string;
  q: string;
  steps: string[];
  ans: string;
  ext: boolean;
  /** Figures (HTML/SVG from the pack build, $maths$ inside) shown beside the steps */
  figs?: string[];
  /** Figures go under the steps, full width */
  wide?: boolean;
  /** "Easy start" example (Grade 6) */
  easy?: boolean;
};

/** Foundation pack games. Code breaker: each answer is looked up in the key to give one letter of the message. */
export type PackGame =
  | {
      kind: "code";
      title: string;
      stem: string;
      items: { qTex: string; a: number }[];
      key: { a: number; c: string }[];
      message: string;
      /** Long questions: two columns (web and print) */
      wide?: boolean;
    }
  | { kind: "grid"; title: string; stem: string; rows: number[]; cols: number[] }
  | { kind: "magic"; title: string; stem: string; squares: { sq: number[][]; total: number; blanks: [number, number][] }[] }
  | { kind: "qs"; title: string; stem: string; cols: number; items: PackQA[] }
  | { kind: "table"; title: string; stem: string; rows: { fTex: string; dTex: string; pTex: string; given: "f" | "d" | "p" }[] };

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
  /** Coursebook reference line for the banner (Foundation, Grade 6 focus); default "chapter · Sections secs" */
  refs?: string;
  /** Short topic name for the cover contents (Grade 6) */
  short?: string;
  games?: PackGame[];
  /** Per repeat row: three blank column layouts (A4 only) or null */
  repeatLay?: (string[] | null)[];
};

export type PackQuizQuestion = {
  sec: string;
  m: number;
  h: number;
  q: string;
  a: string;
  ext: boolean;
  /** Squared paper for working (SVG), A4 only */
  lay?: string;
};

/** Monday baseline check (Grade 6): mod is the curriculum module the question checks. */
export type PackWarmup = { q: string; a: string; mod: string };

/** Course a pack belongs to: decides its route, breadcrumb and print footer (src/lib/packs/index.ts). */
export type PackCourseKey = "igcse" | "aia-g6";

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
  /** Default "igcse" */
  course?: PackCourseKey;
  warmup?: PackWarmup[];
  /** Student PDF under public/, set in src/lib/packs/index.ts (not part of the export) */
  pdf?: string;
  /** Foundation booster pack (fewer topics, games, no Extended tier) */
  tier?: "foundation";
  /** Cover wording that differs from the default Student Pack (from --meta) */
  cover?: {
    kicker: string;
    lines: string[];
    sub: string;
    /** Line under the subtitle; default the IGCSE coursebook */
    book?: string;
    howTo: { title: string; text: string }[];
    quizRow: { title: string; secs: string };
  };
  quizTitle?: string;
  /** Replaces "Sections x to y" in the quiz banner */
  quizScope?: string;
  /** Replaces the Extended note in the quiz marks line */
  quizNote?: string;
};
