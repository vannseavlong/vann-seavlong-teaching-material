import HighlightBox from "@/components/ui/HighlightBox";
import { InlineMath } from "@/components/ui/Math";
import { CoreExtTag, FormulaBox, FormulaRow, LessonSection, Practice, StepBox, WorkedExample } from "./helpers";

const SETS: [string, string, string][] = [
  ["Natural numbers", "Counting numbers", "1, 2, 3, 4, ..."],
  ["Integers", "Whole numbers and their negatives", "..., −2, −1, 0, 1, 2, ..."],
  ["Rational numbers", "Can be written as a fraction of two integers", "−3,  ⅖,  0.75,  0.3̇"],
  ["Irrational numbers", "Cannot be written as a fraction", "√2,  √10,  π"],
];

export default function TypesOfNumberSection() {
  return (
    <LessonSection
      id="types-of-number"
      label="Topic 1"
      title="Types of Number"
      tag={<CoreExtTag />}
      intro="Name a number by the sets it belongs to: natural, integer, rational or irrational, and spot primes, squares, cubes, triangle numbers and reciprocals."
    >
      <HighlightBox variant="blue">
        <p className="font-semibold text-navy-900 mb-1">Key Idea</p>
        <p className="text-slate-500 text-sm">
          One number can belong to several sets. 9 is a natural number, an integer, a rational number and a square
          number. Simplify first: <InlineMath math="\sqrt{25} = 5" /> is rational, but <InlineMath math="\sqrt{24}" /> is
          irrational because 24 is not a square number.
        </p>
      </HighlightBox>

      <FormulaBox title="Definitions">
        <FormulaRow label="Rational" math="\dfrac{a}{b},\; a, b \text{ integers},\; b \neq 0" />
        <FormulaRow label="Prime" math="\text{exactly two factors: 1 and itself (1 is not prime)}" />
        <FormulaRow label="Square number" math="n^2:\; 1, 4, 9, 16, 25, \dots" />
        <FormulaRow label="Cube number" math="n^3:\; 1, 8, 27, 64, 125, \dots" />
        <FormulaRow label="Triangle number" math="\tfrac{1}{2}n(n+1):\; 1, 3, 6, 10, 15, \dots" />
        <FormulaRow label="Reciprocal" math="x \to \dfrac{1}{x},\quad \dfrac{a}{b} \to \dfrac{b}{a}" />
      </FormulaBox>

      <div className="visual my-5 rounded-xl border border-slate-200 bg-white p-4 overflow-x-auto">
        <p className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-3">Number sets, smallest to largest</p>
        <table className="w-full text-sm border-collapse min-w-[520px]">
          <thead>
            <tr className="bg-slate-50 text-left">
              <th className="border border-slate-200 px-3 py-1.5">Set</th>
              <th className="border border-slate-200 px-3 py-1.5">Meaning</th>
              <th className="border border-slate-200 px-3 py-1.5">Examples</th>
            </tr>
          </thead>
          <tbody>
            {SETS.map(([s, m, e]) => (
              <tr key={s}>
                <td className="border border-slate-200 px-3 py-1.5 font-semibold text-navy-900">{s}</td>
                <td className="border border-slate-200 px-3 py-1.5 text-slate-500">{m}</td>
                <td className="border border-slate-200 px-3 py-1.5">{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-slate-500">
          Every natural number is an integer, and every integer is rational. Terminating and recurring decimals are
          rational; a decimal that never ends and never repeats is irrational.
        </p>
      </div>

      <WorkedExample title="From the list −4, 0.25, √9, √7, 21, 27, π, 1/3 write down (a) the integers, (b) the irrational numbers, (c) a prime number, (d) a cube number, (e) a triangle number, (f) the reciprocal of 1/3.">
        <StepBox n={1}>
          Simplify first: <InlineMath math="\sqrt{9} = 3" />. (a) Integers: <strong>−4, √9, 21, 27</strong>.
        </StepBox>
        <StepBox n={2}>
          (b) <InlineMath math="\sqrt{7}" /> (7 is not square) and <InlineMath math="\pi" />. The others are rational:{" "}
          <InlineMath math="0.25 = \tfrac{1}{4}" />.
        </StepBox>
        <StepBox n={3}>
          (c) <InlineMath math="\sqrt{9} = 3" /> is prime. (d) <InlineMath math="27 = 3^3" />. (e) 21 is in 1, 3, 6, 10,
          15, 21. (f) <InlineMath math="\tfrac{1}{3} \to 3" />.
        </StepBox>
      </WorkedExample>

      <Practice
        problem={
          <p>
            From the list <InlineMath math="-7,\; \tfrac{2}{5},\; \sqrt{16},\; \sqrt{12},\; 1,\; 0.\dot{3},\; 64,\; 15,\; 29" />{" "}
            write down (a) the integers, (b) the prime numbers, (c) the square numbers, (d) the cube numbers, (e) the
            triangle numbers, (f) the irrational numbers, (g) the reciprocal of <InlineMath math="\tfrac{2}{5}" />.
          </p>
        }
        answer={
          <>
            <p>(a) −7, √16 (= 4), 1, 64, 15, 29</p>
            <p>(b) 29</p>
            <p>(c) √16 (= 4), 1, 64</p>
            <p>(d) 1, 64</p>
            <p>(e) 1, 15</p>
            <p>(f) √12 (12 is not a square number). <InlineMath math="0.\dot{3} = \tfrac{1}{3}" /> is rational.</p>
            <p>(g) <InlineMath math="\tfrac{5}{2}" /></p>
          </>
        }
      />
    </LessonSection>
  );
}
