import HighlightBox from "@/components/ui/HighlightBox";
import { InlineMath } from "@/components/ui/Math";
import { CoreExtTag, FormulaBox, FormulaRow, LessonSection, Practice, StepBox, WorkedExample } from "./helpers";

const LINE = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];
const START = -4;
const MOVE = 5;
/** Horizontal centre of a number on the line, as a percentage */
const at = (n: number) => ((LINE.indexOf(n) + 0.5) / LINE.length) * 100;

export default function DirectedNumbersSection() {
  return (
    <LessonSection
      id="directed-numbers"
      label="Topic 5"
      title="Directed Numbers and Ordering"
      tag={<CoreExtTag />}
      intro="Order positive and negative numbers with inequality symbols, calculate with negatives, and solve temperature and height problems."
    >
      <HighlightBox variant="blue">
        <p className="font-semibold text-navy-900 mb-1">Key Idea</p>
        <p className="text-slate-500 text-sm">
          On a number line, values increase to the right, so −7 is <strong>less</strong> than −2 even though 7 is more
          than 2. Adding a negative moves left; subtracting a negative moves right. The difference between two
          values is the larger minus the smaller.
        </p>
      </HighlightBox>

      <FormulaBox title="Rules for signs">
        <FormulaRow label="Add a negative" math="a + (-b) = a - b" />
        <FormulaRow label="Subtract a negative" math="a - (-b) = a + b" />
        <FormulaRow label="Same signs (× or ÷)" math="(-) \times (-) = (+),\quad (-) \div (-) = (+)" />
        <FormulaRow label="Different signs (× or ÷)" math="(-) \times (+) = (-),\quad (+) \div (-) = (-)" />
        <FormulaRow label="Inequality symbols" math="<,\; \le,\; >,\; \ge,\; \neq" />
      </FormulaBox>

      <div className="visual my-5 rounded-xl border border-slate-200 bg-white p-4 overflow-x-auto">
        <p className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-3">Number line: −4 + 5 = 1</p>
        <div className="relative min-w-[520px] pt-8 pb-2">
          <div
            className="absolute top-[2.375rem] h-px bg-slate-400"
            style={{ left: `${at(LINE[0])}%`, right: `${100 - at(LINE[LINE.length - 1])}%` }}
          />
          <div
            className="absolute top-3 h-5 rounded-t-full border-2 border-b-0 border-aa-primary"
            style={{ left: `${at(START)}%`, width: `${at(START + MOVE) - at(START)}%` }}
            aria-hidden
          />
          <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${LINE.length}, minmax(0, 1fr))` }}>
            {LINE.map((n) => (
              <li key={n} className="flex flex-col items-center">
                <span className="h-3 w-px bg-slate-500" />
                <span className={`mt-1 text-sm tabular-nums ${n === START || n === START + MOVE ? "font-bold text-aa-primary" : "text-slate-600"}`}>
                  {n}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Start at −4 and move 5 to the right (adding a positive). To work out −4 − 5, move 5 to the left instead
          and land on −9.
        </p>
      </div>

      <WorkedExample title="At 05:00 the temperature is −8 °C. It rises 13 degrees by noon, then falls 7 degrees by 22:00. Find the temperature at 22:00 and the difference between the 05:00 and noon temperatures.">
        <StepBox n={1}>
          Noon: <InlineMath math="-8 + 13 = 5\,^\circ\text{C}" />.
        </StepBox>
        <StepBox n={2}>
          22:00: <InlineMath math="5 - 7 = \boxed{-2\,^\circ\text{C}}" />.
        </StepBox>
        <StepBox n={3}>
          Difference: <InlineMath math="5 - (-8) = 5 + 8 = \boxed{13}" /> degrees.
        </StepBox>
      </WorkedExample>

      <WorkedExample title="(a) Write −3, 2, −0.5, −7, 0 in order, smallest first. (b) Work out (−4) × (−6) ÷ (−3).">
        <StepBox n={1}>
          (a) <InlineMath math="-7 < -3 < -0.5 < 0 < 2" />.
        </StepBox>
        <StepBox n={2}>
          (b) Left to right: <InlineMath math="(-4) \times (-6) = 24" />, then{" "}
          <InlineMath math="24 \div (-3) = \boxed{-8}" />.
        </StepBox>
      </WorkedExample>

      <Practice
        problem={
          <p>
            (a) Work out <InlineMath math="-12 - (-5) + 3" />. (b) Work out <InlineMath math="(-2)^3 \times (-1)" />. (c)
            Write the correct symbol, &lt; or &gt;, between −5 and −9. (d) A diver is at −14 m. She rises 9 m and then
            dives 6 m. Find her final depth and the difference between her highest and lowest positions.
          </p>
        }
        answer={
          <>
            <p>(a) <InlineMath math="-12 + 5 + 3 = -4" /></p>
            <p>(b) <InlineMath math="-8 \times (-1) = 8" /></p>
            <p>(c) <InlineMath math="-5 > -9" /></p>
            <p>
              (d) <InlineMath math="-14 + 9 = -5" />, then <InlineMath math="-5 - 6 = -11" /> m. Highest −5 m,
              lowest −14 m: difference <InlineMath math="-5 - (-14) = 9" /> m.
            </p>
          </>
        }
      />
    </LessonSection>
  );
}
