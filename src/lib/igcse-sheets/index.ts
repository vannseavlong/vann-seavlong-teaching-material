// Herrington Grade 9 IGCSE practice sheets, rendered with the shared review-paper renderer
// (src/components/review/DataPaper.tsx) at /igcse/sheets/<slug>. Add a sheet: write a paper file here and
// list it below with its chapters; the catalog entry in src/content/herrington/index.ts is built from this list.
import type { AiReviewPaper } from "@/lib/ai-review-papers/types";
import ch56Revision from "./ch5-6-revision";

export type IgcseSheet = {
  /** Chapters covered; the sheet is filed under the first one */
  chapters: number[];
  addedOn: string;
  calculator: boolean;
  paper: AiReviewPaper;
};

export const igcseSheets: IgcseSheet[] = [{ chapters: [5, 6], addedOn: "2026-12-15", calculator: false, paper: ch56Revision }];

export const sheetHref = (slug: string) => `/igcse/sheets/${slug}`;

export const getIgcseSheet = (slug: string) => igcseSheets.find((s) => s.paper.slug === slug)?.paper;
