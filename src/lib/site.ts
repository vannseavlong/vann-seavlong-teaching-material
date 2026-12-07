/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL in the deploy environment. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_NAME = "Techie Club";
export const SITE_TITLE = "Techie Club: lessons, practice and revision papers";
export const SITE_DESCRIPTION =
  "Lessons, interactive practice, worksheets, revision papers and formula sheets for IB Diploma Mathematics AA and AI, AIA Mathematics, IGCSE Mathematics and more.";
export const AUTHOR = "VANN Seavlong";
/** Owner's portfolio: every mention of AUTHOR on the site links here. */
export const AUTHOR_URL = "https://vann-seavlong.vercel.app/";

/** One line under the homepage title: who the site is for. */
export const SITE_TAGLINE = "For IB Diploma, AIA, IGCSE and Grade 10 students. Pick your course, read the lesson, practise, then test yourself with exam-style papers.";

/** Homepage "About the teacher". Draft written 2026-12-08 from the courses on this site: edit freely. */
export const AUTHOR_ROLE = "Mathematics and science teacher";
export const AUTHOR_BIO = [
  "I teach IB Diploma Mathematics (Analysis & Approaches and Applications & Interpretation), AIA Mathematics for Grades 6 and 9, IGCSE Mathematics for Grade 9 students at Herrington International School, and Grade 10 maths and science.",
  "Every lesson, practice set and paper here is written for my own classes. IB material follows the current syllabus and the notation of the IB formula booklet, so what you read here matches what you see in the exam.",
];
