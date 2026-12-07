import Link from "next/link";
import type { Metadata } from "next";
import { InlineMath } from "@/components/ui/Math";
import { CoreExtTag } from "./_sections/helpers";
import TypesOfNumberSection from "./_sections/TypesOfNumber";
import FactorsMultiplesSection from "./_sections/FactorsMultiples";
import PowersRootsSection from "./_sections/PowersRoots";
import OrderOfOperationsSection from "./_sections/OrderOfOperations";
import DirectedNumbersSection from "./_sections/DirectedNumbers";

import { CHAPTER_LESSON_TOPICS, IGCSE_COURSE_HREF as COURSE_HREF } from "@/content/herrington";

const CHAPTER_1_TOPICS = CHAPTER_LESSON_TOPICS[1];

export const metadata: Metadata = {
  title: "Chapter 1: Review of Number Concepts | Lesson | Grade 9 Cambridge IGCSE Mathematics",
  description:
    "Types of number, prime factors, HCF and LCM, squares, cubes and roots, order of operations and directed numbers, with worked examples and practice.",
};

function LessonHero() {
  return (
    <div className="bg-gradient-to-br from-navy-900 to-navy-700 text-white pt-28 pb-16 px-6">
      <div className="max-w-[1000px] mx-auto">
        <nav className="text-sm text-ai-light mb-6 flex items-center gap-2 flex-wrap">
          <Link href={COURSE_HREF} className="hover:underline">
            Grade 9 Cambridge IGCSE Mathematics
          </Link>
          <span className="opacity-50">›</span>
          <span>Chapter 1</span>
          <span className="opacity-50">›</span>
          <span className="text-white">Lesson</span>
        </nav>
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded">Chapter 1</span>
          <CoreExtTag />
        </div>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">Review of Number Concepts</h1>
        <p className="text-ai-light text-lg max-w-2xl mb-8">
          The number facts every later chapter uses: types of number, prime factors with HCF and LCM, squares, cubes
          and roots, the order of operations, and calculating with negative numbers.
        </p>
        <div className="flex gap-6 text-sm text-ai-light flex-wrap">
          <span>5 topics</span>
          <span>Mostly non-calculator</span>
        </div>
      </div>
    </div>
  );
}

function Contents() {
  return (
    <nav aria-label="Topics in this lesson" className="border-b border-slate-200 bg-white px-6 py-4">
      <ol className="max-w-[1000px] mx-auto flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {CHAPTER_1_TOPICS.map(([id, title], i) => (
          <li key={id}>
            <a href={`#${id}`} className="text-aa-primary hover:underline">
              {i + 1}. {title}
            </a>
          </li>
        ))}
        <li>
          <a href="#summary" className="text-slate-500 hover:underline">
            Summary
          </a>
        </li>
      </ol>
    </nav>
  );
}

const SUMMARY: { title: string; items: string[] }[] = [
  {
    title: "Types of number",
    items: ["\\text{rational} = \\dfrac{a}{b}\;(b \\neq 0)", "\\sqrt{2}, \\pi \\text{ irrational}", "\\text{prime: exactly two factors}"],
  },
  {
    title: "HCF and LCM",
    items: ["\\text{HCF: common primes, lowest powers}", "\\text{LCM: all primes, highest powers}", "\\text{HCF} \\times \\text{LCM} = a \\times b"],
  },
  {
    title: "Roots",
    items: ["\\sqrt{2^4 \\times 3^2} = 2^2 \\times 3", "\\sqrt[3]{-27} = -3", "49 < 50 < 64 \\Rightarrow 7 < \\sqrt{50} < 8"],
  },
  {
    title: "Order and signs",
    items: ["\\text{B, I, then D/M, then A/S (left to right)}", "a - (-b) = a + b", "(-) \\times (-) = (+)"],
  },
];

function Summary() {
  return (
    <section id="summary" className="py-16 px-6 bg-white border-t border-slate-200">
      <div className="max-w-[1000px] mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-6">Key Facts at a Glance</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {SUMMARY.map(({ title, items }) => (
            <div key={title} className="bg-navy-900 text-white rounded-xl px-6 py-5">
              <p className="text-xs font-bold uppercase tracking-wider text-ai-light mb-3">{title}</p>
              <ul className="space-y-2">
                {items.map((f) => (
                  <li key={f} className="text-sm">
                    <InlineMath math={f} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mb-6">
          Chapter title and order follow the coursebook used in class (see{" "}
          <Link href={`${COURSE_HREF}#reference`} className="text-aa-primary hover:underline">
            reference
          </Link>
          ). Explanations, examples and practice on this page are written for this course.
        </p>
        <div className="flex flex-col sm:flex-row justify-between gap-4 pt-8 border-t border-slate-200">
          <Link href={COURSE_HREF} className="text-sm font-semibold text-aa-primary hover:underline">
            ← Back to the course
          </Link>
          <a href="#types-of-number" className="text-sm font-semibold text-slate-500 hover:text-aa-primary">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main>
      <LessonHero />
      <Contents />
      <TypesOfNumberSection />
      <FactorsMultiplesSection />
      <PowersRootsSection />
      <OrderOfOperationsSection />
      <DirectedNumbersSection />
      <Summary />
    </main>
  );
}
