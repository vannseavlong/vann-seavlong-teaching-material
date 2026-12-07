import HighlightBox from "@/components/ui/HighlightBox";
import { InlineMath } from "@/components/ui/Math";
import { CoreExtTag, FormulaBox, FormulaRow, LessonSection, Practice, StepBox, WorkedExample } from "./helpers";

const ORDER: [string, string][] = [
  ["B", "Brackets"],
  ["I", "Indices (powers, roots)"],
  ["D M", "Divide and multiply, left to right"],
  ["A S", "Add and subtract, left to right"],
];

export default function OrderOfOperationsSection() {
  return (
    <LessonSection
      id="order-of-operations"
      label="Topic 4"
      title="Order of Operations"
      tag={<CoreExtTag />}
      alt
      intro="Work out a calculation in the correct order, place brackets to make a statement true, and enter fractions on a calculator with brackets."
    >
      <HighlightBox variant="blue">
        <p className="font-semibold text-navy-900 mb-1">Key Idea</p>
        <p className="text-slate-500 text-sm">
          Multiplication does not come before division: they have equal priority and are done left to right, and the
          same holds for addition and subtraction. A fraction line groups its top and its bottom as if each were in
          brackets.
        </p>
      </HighlightBox>

      <FormulaBox title="Priority rules">
        <FormulaRow label="Equal priority" math="12 \div 3 \times 2 = 4 \times 2 = 8 \;(\text{not } 2)" />
        <FormulaRow label="Fraction line" math="\dfrac{8 + 4}{2 + 1} = (8 + 4) \div (2 + 1) = 4" />
        <FormulaRow label="Power of a negative" math="(-3)^2 = 9,\quad -3^2 = -9" />
      </FormulaBox>

      <div className="visual my-5 rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-3">BIDMAS, first to last</p>
        <ol className="flex flex-wrap items-stretch gap-2">
          {ORDER.map(([k, v], i) => (
            <li key={k} className="flex items-center gap-2">
              <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                <span className="block font-bold text-navy-900">{k}</span>
                <span className="text-slate-500">{v}</span>
              </span>
              {i < ORDER.length - 1 && <span className="text-slate-400">→</span>}
            </li>
          ))}
        </ol>
      </div>

      <WorkedExample title="Work out 18 − 3 × (2 + 4)² ÷ 9.">
        <StepBox n={1}>Brackets: <InlineMath math="2 + 4 = 6" />.</StepBox>
        <StepBox n={2}>Index: <InlineMath math="6^2 = 36" />.</StepBox>
        <StepBox n={3}>
          Multiply and divide, left to right: <InlineMath math="3 \times 36 = 108,\; 108 \div 9 = 12" />.
        </StepBox>
        <StepBox n={4}>
          Subtract: <InlineMath math="18 - 12 = \boxed{6}" />.
        </StepBox>
      </WorkedExample>

      <WorkedExample title="Insert brackets to make 6 + 4 × 5 − 2 = 30 true.">
        <StepBox n={1}>
          Without brackets: <InlineMath math="6 + 20 - 2 = 24" />. Try grouping to make a product of 30.
        </StepBox>
        <StepBox n={2}>
          <InlineMath math="(6 + 4) \times (5 - 2) = 10 \times 3 = 30" />. ✓
        </StepBox>
      </WorkedExample>

      <WorkedExample title="Use a calculator to work out (7.2 + 3.85) ÷ (4.1 − 1.6), written as a fraction with 7.2 + 3.85 on top.">
        <StepBox n={1}>
          Type brackets around the top and the bottom:{" "}
          <span className="font-mono text-sm">(7.2 + 3.85) ÷ (4.1 − 1.6) =</span>, or use the fraction key.
        </StepBox>
        <StepBox n={2}>
          <InlineMath math="11.05 \div 2.5 = \boxed{4.42}" />. Without brackets the calculator gives{" "}
          <InlineMath math="7.2 + 3.85 \div 4.1 - 1.6 \approx 6.54" />, which is wrong.
        </StepBox>
      </WorkedExample>

      <Practice
        problem={
          <p>
            Work out without a calculator: (a) <InlineMath math="40 - 4^2 \div 8 \times 3" /> (b){" "}
            <InlineMath math="\dfrac{5 + 3^2}{2 \times 7}" /> (c) <InlineMath math="(-2)^2 - 2^2" />. (d) Insert one
            pair of brackets to make <InlineMath math="12 \div 4 - 2 \times 3 = 18" /> true.
          </p>
        }
        answer={
          <>
            <p>(a) <InlineMath math="40 - 16 \div 8 \times 3 = 40 - 2 \times 3 = 40 - 6 = 34" /></p>
            <p>(b) <InlineMath math="\dfrac{5 + 9}{14} = \dfrac{14}{14} = 1" /></p>
            <p>(c) <InlineMath math="4 - 4 = 0" /></p>
            <p>(d) <InlineMath math="12 \div (4 - 2) \times 3 = 6 \times 3 = 18" /></p>
          </>
        }
      />
    </LessonSection>
  );
}
