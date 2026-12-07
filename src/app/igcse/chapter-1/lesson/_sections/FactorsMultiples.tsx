import HighlightBox from "@/components/ui/HighlightBox";
import { InlineMath } from "@/components/ui/Math";
import { CoreExtTag, FormulaBox, FormulaRow, LessonSection, Practice, StepBox, WorkedExample } from "./helpers";

/** Factor tree for 360: [composite, prime split off] at each level */
const TREE: [number, number][] = [
  [360, 2],
  [180, 2],
  [90, 2],
  [45, 3],
  [15, 3],
];

export default function FactorsMultiplesSection() {
  return (
    <LessonSection
      id="factors-multiples"
      label="Topic 2"
      title="Factors, Multiples, HCF and LCM"
      tag={<CoreExtTag />}
      alt
      intro="Write a number as a product of primes, then use the prime factors to find the highest common factor and the lowest common multiple."
    >
      <HighlightBox variant="blue">
        <p className="font-semibold text-navy-900 mb-1">Key Idea</p>
        <p className="text-slate-500 text-sm">
          A <strong>factor</strong> divides a number exactly; a <strong>multiple</strong> is in its times table. Every
          whole number above 1 has exactly one prime factorisation. HCF problems ask for the largest equal share
          (tiles, groups); LCM problems ask when repeating events next happen together (buses, lights).
        </p>
      </HighlightBox>

      <FormulaBox title="Prime factors">
        <FormulaRow label="Product of primes" math="360 = 2^3 \times 3^2 \times 5" />
        <FormulaRow label="HCF" math="\text{common primes, lowest power of each}" />
        <FormulaRow label="LCM" math="\text{every prime, highest power of each}" />
        <FormulaRow label="Check (two numbers)" math="\text{HCF} \times \text{LCM} = a \times b" />
      </FormulaBox>

      <div className="visual my-5 rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-3">Factor tree for 360</p>
        <div className="font-mono text-sm space-y-1">
          {TREE.map(([n, p], i) => (
            <div key={n} className="flex items-center gap-3" style={{ paddingLeft: `${i * 1.25}rem` }}>
              <span className="font-semibold text-navy-900 w-10 text-right">{n}</span>
              <span className="text-slate-400">=</span>
              <span className="rounded-full border border-aa-primary px-2 text-aa-primary">{p}</span>
              <span className="text-slate-400">×</span>
              <span>{n / p}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Split off a prime each time until the last number is prime (here 5). Circled primes: 2, 2, 2, 3, 3, 5, so{" "}
          <InlineMath math="360 = 2^3 \times 3^2 \times 5" />.
        </p>
      </div>

      <WorkedExample title="Find the HCF and the LCM of 84 and 90.">
        <StepBox n={1}>
          <InlineMath math="84 = 2^2 \times 3 \times 7" /> and <InlineMath math="90 = 2 \times 3^2 \times 5" />.
        </StepBox>
        <StepBox n={2}>
          HCF: primes in both are 2 and 3, lowest powers <InlineMath math="2^1, 3^1" />, so{" "}
          <InlineMath math="\text{HCF} = 2 \times 3 = \boxed{6}" />.
        </StepBox>
        <StepBox n={3}>
          LCM: all primes, highest powers:{" "}
          <InlineMath math="2^2 \times 3^2 \times 5 \times 7 = \boxed{1260}" />.
        </StepBox>
        <StepBox n={4}>
          Check: <InlineMath math="6 \times 1260 = 7560 = 84 \times 90" />.
        </StepBox>
      </WorkedExample>

      <WorkedExample title="Bus A leaves the station every 12 minutes and bus B every 18 minutes. Both leave at 08:00. When do they next leave together?">
        <StepBox n={1}>
          &quot;Next together&quot; means a common multiple, so find the LCM. <InlineMath math="12 = 2^2 \times 3" />,{" "}
          <InlineMath math="18 = 2 \times 3^2" />.
        </StepBox>
        <StepBox n={2}>
          <InlineMath math="\text{LCM} = 2^2 \times 3^2 = 36" /> minutes, so they leave together at{" "}
          <strong>08:36</strong>.
        </StepBox>
      </WorkedExample>

      <Practice
        problem={
          <p>
            (a) Write 252 as a product of its prime factors in index form. (b) Hence find the HCF and the LCM of 252
            and 120.
          </p>
        }
        answer={
          <>
            <p>(a) <InlineMath math="252 = 2^2 \times 3^2 \times 7" /></p>
            <p>
              (b) <InlineMath math="120 = 2^3 \times 3 \times 5" />. HCF{" "}
              <InlineMath math="= 2^2 \times 3 = 12" />. LCM{" "}
              <InlineMath math="= 2^3 \times 3^2 \times 5 \times 7 = 2520" />.
            </p>
            <p>Check: <InlineMath math="12 \times 2520 = 30\,240 = 252 \times 120" />.</p>
          </>
        }
      />

      <Practice
        problem={
          <p>
            A floor 240 cm by 180 cm is covered with identical square tiles with no cutting. Find the side of the
            largest tile that can be used and the number of tiles needed.
          </p>
        }
        answer={
          <>
            <p>
              Largest equal length means HCF. <InlineMath math="240 = 2^4 \times 3 \times 5" />,{" "}
              <InlineMath math="180 = 2^2 \times 3^2 \times 5" />, so{" "}
              <InlineMath math="\text{HCF} = 2^2 \times 3 \times 5 = 60" /> cm.
            </p>
            <p>
              Tiles: <InlineMath math="\tfrac{240}{60} \times \tfrac{180}{60} = 4 \times 3 = 12" />.
            </p>
          </>
        }
      />
    </LessonSection>
  );
}
