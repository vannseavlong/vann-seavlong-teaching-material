// Types and helpers for the AI SL summative revision papers.
// Text conventions (see RichText in DataPaper.tsx): \( ... \) inline KaTeX; \[ ... \] display KaTeX, either the whole string or inside text (renders on its own line).
// Plain "$" is a dollar sign. `final` strings are plain text (no LaTeX).
import type { AnswerCheckSpec } from "@/lib/answer-check";

export type ReviewPart = {
  /** Part letter, or "•" for an unlettered question */
  l: string;
  /** Roman sub-part, e.g. "i" for (a)(i). Omit when the part has no sub-parts. */
  sub?: string;
  marks: number;
  /** Question statement */
  q: string;
  /** Optional context shown immediately above this part */
  ctx?: string;
  /** Ruled working lines (default 3) */
  lines?: number;
  /** Short label on the answer card */
  restate?: string;
  /** Worked solution — text, or a whole-string \[ ... \] block */
  steps: string[];
  /** Plain-text final answer */
  final: string;
  note?: string;
  /** Web answer box with a Check button (src/lib/answer-check.ts); print keeps the answer line */
  check?: AnswerCheckSpec;
};

export type ReviewTable = {
  /** Header cells, then rows; cells accept \( \) inline math */
  head: string[];
  rows: string[][];
};

export type ReviewFigure = {
  /** Path under /public, e.g. "/review/set1-q2-bouncing-ball.svg" */
  src: string;
  alt: string;
  /** Natural size of the exported asset, in px */
  width: number;
  height: number;
};

export type ReviewQuestion = {
  n: number;
  /** IB paper section; a section heading is shown when it changes between questions */
  section?: "A" | "B";
  /** Past-paper code of the original question, e.g. "25N.1.SL.TZ1.2"; shown under the question banner */
  ref?: string;
  /** Bold lead-in line, e.g. "In this question, give all answers to two decimal places." */
  instruction?: string;
  /** Diagram shown after the context and before the table */
  figure?: ReviewFigure;
  /** Table shown after the context, e.g. the values in a data table */
  table?: ReviewTable;
  /** Context shown before the first part */
  ctx?: string[];
  parts: ReviewPart[];
};

/** Header text for papers outside IB AI SL (e.g. AIA tests). Omit for IB AI papers to keep their defaults. */
export type PaperFrame = {
  /** Course line in the web hero */
  heroCourse: string;
  /** Course line on the printed A4 header */
  sheetCourse: string;
  /** Level line on the printed A4 header */
  sheetLevel: string;
  /** Note under the hero stats */
  note: string;
  /** Bullets on the printed A4 header */
  instructions: string[];
  /** Line under each section heading */
  sectionNotes?: Partial<Record<"A" | "B", string>>;
  /** Footer back link */
  backHref: string;
  backLabel: string;
};

/** Worked example shown in full (not hidden) in an explanation block */
export type ExplainExample = {
  q: string;
  steps: string[];
  answer: string;
  /** Show steps as numbered "Step n" rows */
  numbered?: boolean;
  /** Colour key shown above the steps (text with \( \) maths, e.g. coloured terms) */
  key?: string;
};

/** Teaching block shown before the questions on an "Explain & Practice" sheet */
export type ExplainBlock = {
  id: string;
  title: string;
  points: string[];
  table?: { head: string[]; rows: string[][] };
  examples?: ExplainExample[];
  /** Interleaved sheets: question numbers practised straight after this block */
  questionNs?: number[];
};

export type AiReviewPaper = {
  slug: string;
  /** Revision session number (1-based) */
  session: number;
  topic: string;
  title: string;
  subtitle: string;
  minutes: number;
  /** Lesson anchor on the lesson page */
  lessonAnchor: string;
  /** Lesson page path; defaults to /ai/unit-1/lesson */
  lessonHref?: string;
  /** Credit line for questions adapted from another author; shown above the exercise and in the PDF export */
  source?: string;
  /** Non-IB header text; when set, the lesson link is hidden unless lessonHref is given */
  frame?: PaperFrame;
  /** Optional explanation section rendered before the questions */
  explain?: ExplainBlock[];
  /** "interleaved": each explanation block is followed by its own questions (see ExplainBlock.questionNs) */
  layout?: "interleaved";
  questions: ReviewQuestion[];
};

export const paperMarks = (p: AiReviewPaper) =>
  p.questions.reduce((s, q) => s + q.parts.reduce((t, x) => t + x.marks, 0), 0);

export const questionMarks = (q: ReviewQuestion) =>
  q.parts.reduce((t, x) => t + x.marks, 0);

