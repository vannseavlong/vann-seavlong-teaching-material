import HighlightBox from "@/components/ui/HighlightBox";
import { InlineMath } from "@/components/ui/Math";
import { CoreExtTag, FormulaBox, FormulaRow, LessonSection, Practice, StepBox, WorkedExample } from "./helpers";

const ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

export default function PowersRootsSection() {
  return (
    <LessonSection
      id="powers-roots"
      label="Topic 3"
      title="Squares, Cubes and Roots"
      tag={<CoreExtTag />}
      intro="Find squares, cubes, square roots and cube roots, use prime factors to take exact roots, and place a root between two whole numbers."
    >
      <HighlightBox variant="blue">
        <p className="font-semibold text-navy-900 mb-1">Key Idea</p>
        <p className="text-slate-500 text-sm">
          A number is a perfect square when every prime in its factorisation has an <strong>even</strong> power, and a
          perfect cube when every power is a <strong>multiple of 3</strong>. Halve the powers for the square root;
          divide them by 3 for the cube root. A cube root of a negative number is negative.
        </p>
      </HighlightBox>

      <FormulaBox title="Powers and roots">
        <FormulaRow label="Square, cube" math="a^2 = a \times a,\quad a^3 = a \times a \times a" />
        <FormulaRow label="Square root" math="\sqrt{a^2} = a\; (a \ge 0),\quad \sqrt{49} = 7" />
        <FormulaRow label="Cube root" math="\sqrt[3]{a^3} = a,\quad \sqrt[3]{-8} = -2" />
        <FormulaRow label="Root from primes" math="\sqrt{2^4 \times 3^2} = 2^2 \times 3 = 12" />
        <FormulaRow label="Between integers" math="49 < 50 < 64 \Rightarrow 7 < \sqrt{50} < 8" />
      </FormulaBox>

      <div className="visual my-5 rounded-xl border border-slate-200 bg-white p-4 overflow-x-auto">
        <p className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-3">Learn these by heart</p>
        <table className="text-sm text-center border-collapse min-w-[640px]">
          <tbody>
            {[
              ["n", (n: number) => n],
              ["n²", (n: number) => n * n],
              ["n³", (n: number) => (n <= 10 ? n ** 3 : "")],
            ].map(([label, f]) => (
              <tr key={label as string}>
                <th className="border border-slate-200 bg-slate-50 px-2 py-1.5 font-semibold text-navy-900">
                  {label as string}
                </th>
                {ROWS.map((n) => (
                  <td key={n} className="border border-slate-200 px-2 py-1.5 tabular-nums">
                    {(f as (n: number) => number | string)(n)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-slate-500">Squares to 15² and cubes to 10³ come up in non-calculator papers.</p>
      </div>

      <WorkedExample title="Use prime factors to find √1764 and ∛2744 without a calculator.">
        <StepBox n={1}>
          <InlineMath math="1764 = 2^2 \times 3^2 \times 7^2" />. All powers even, so halve them:{" "}
          <InlineMath math="\sqrt{1764} = 2 \times 3 \times 7 = \boxed{42}" />.
        </StepBox>
        <StepBox n={2}>
          <InlineMath math="2744 = 2^3 \times 7^3" />. Divide the powers by 3:{" "}
          <InlineMath math="\sqrt[3]{2744} = 2 \times 7 = \boxed{14}" />.
        </StepBox>
      </WorkedExample>

      <WorkedExample title="Find the smallest whole number that 72 must be multiplied by to give a square number.">
        <StepBox n={1}>
          <InlineMath math="72 = 2^3 \times 3^2" />. The power of 2 is odd.
        </StepBox>
        <StepBox n={2}>
          Multiply by 2 to make it even: <InlineMath math="2^4 \times 3^2 = 144 = 12^2" />. Answer:{" "}
          <strong>2</strong>.
        </StepBox>
      </WorkedExample>

      <Practice
        problem={
          <p>
            (a) Use prime factors to find <InlineMath math="\sqrt{576}" /> and <InlineMath math="\sqrt[3]{3375}" />. (b)
            Between which two consecutive whole numbers does <InlineMath math="\sqrt{90}" /> lie? (c) Find{" "}
            <InlineMath math="\sqrt[3]{-125}" />. (d) Find the smallest whole number that 98 must be multiplied by to
            give a square number.
          </p>
        }
        answer={
          <>
            <p>
              (a) <InlineMath math="576 = 2^6 \times 3^2" />, so <InlineMath math="\sqrt{576} = 2^3 \times 3 = 24" />.{" "}
              <InlineMath math="3375 = 3^3 \times 5^3" />, so <InlineMath math="\sqrt[3]{3375} = 15" />.
            </p>
            <p>(b) <InlineMath math="81 < 90 < 100" />, so between 9 and 10.</p>
            <p>(c) <InlineMath math="-5" />, since <InlineMath math="(-5)^3 = -125" />.</p>
            <p>(d) <InlineMath math="98 = 2 \times 7^2" />; multiply by 2 to get <InlineMath math="196 = 14^2" />.</p>
          </>
        }
      />
    </LessonSection>
  );
}
