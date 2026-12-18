import type { AiReviewPaper } from "@/lib/ai-review-papers/types";
import { part } from "@/lib/ai-review-papers/build";
import type { AnswerCheckSpec } from "@/lib/answer-check";

const m = String.raw;

// Colours for step-by-step worked examples (KaTeX \textcolor). Each example's key says what each colour marks.
const B = (s: string) => m`\textcolor{#2563eb}{${s}}`; // blue
const O = (s: string) => m`\textcolor{#ea580c}{${s}}`; // orange
const G = (s: string) => m`\textcolor{#059669}{${s}}`; // green

// Herrington Grade 9 IGCSE: equation practice for coursebook 6.1 Solving equations (linear),
// with forming equations from words. Interleaved: each skill's explanation and solved examples,
// then its practice, then mixed exam-style practice. All answers checked with sympy.

const paper: AiReviewPaper = {
  slug: "ch6-equations",
  session: 1,
  topic: "Solving linear equations: two-step, unknowns on both sides, brackets, fractions and forming equations",
  title: "Equations Practice: Chapter 6.1",
  subtitle: "Practice Sheet",
  minutes: 90,
  lessonAnchor: "",
  layout: "interleaved",
  frame: {
    heroCourse: "Grade 9 Cambridge IGCSE Mathematics",
    sheetCourse: "Cambridge IGCSE Mathematics 0580",
    sheetLevel: "Grade 9 Practice: 6.1 Solving equations",
    note: "Work one skill at a time: read the method, cover and retry the solved examples, then do the practice. Type each answer and press Check; tap Show Answer for the worked solution.",
    instructions: [
      "Work one skill at a time: method, solved examples, then practice.",
      "No calculator. Show every step: write what you do to both sides.",
      "Check each answer by substituting it back into the original equation.",
      "(E) marks Extended content.",
    ],
    backHref: "/courses/herrington-g9-igcse-math",
    backLabel: "← Back to course",
  },

  explain: [
    {
      id: "two-step-equations",
      title: "6.1 One-step and two-step equations",
      questionNs: [1],
      table: {
        head: ["Key vocabulary", "Meaning"],
        rows: [
          ["Equation", m`Two expressions that are equal, such as \(3x + 5 = 20\)`],
          ["Unknown", m`The letter whose value you find, such as \(x\)`],
          ["Solve", "Find the value of the unknown that makes the equation true"],
          ["Inverse operation", m`The operation that undoes another: \(+\) and \(-\), \(\times\) and \(\div\)`],
          ["Solution", m`The value that works, such as \(x = 5\)`],
        ],
      },
      points: [
        "Whatever you do to one side, do to the other side. The equation stays balanced.",
        m`Undo the operations in reverse order: in \(3x + 5\), \(x\) was multiplied by 3 and then 5 was added, so subtract 5 first, then divide by 3.`,
        m`A solution can be negative or a fraction. Leave \(x = -\tfrac37\) as a fraction, not a rounded decimal.`,
        "Check by substituting: put the answer back into the left side and the right side; both must give the same number.",
      ],
      examples: [
        {
          q: m`Solve \(3x + 5 = 20\).`,
          numbered: true,
          key: m`\(${B(m`\text{inverse operation, both sides}`)}\), \(${O(m`\text{solution}`)}\).`,
          steps: [
            m`Undo \(+5\): subtract 5 from both sides: \(3x + 5 ${B(m`- 5`)} = 20 ${B(m`- 5`)}\), so \(3x = 15\).`,
            m`Undo \(\times 3\): divide both sides by 3: \(\dfrac{3x}{${B(m`3`)}} = \dfrac{15}{${B(m`3`)}}\), so \(${O(m`x = 5`)}\).`,
            m`Check: \(3 \times 5 + 5 = 20\). Correct.`,
          ],
          answer: m`\(x = 5\)`,
        },
        {
          q: m`Solve \(\dfrac{x}{4} - 3 = 2\).`,
          numbered: true,
          key: m`\(${B(m`\text{inverse operation, both sides}`)}\), \(${O(m`\text{solution}`)}\).`,
          steps: [
            m`Undo \(-3\): add 3 to both sides: \(\dfrac{x}{4} = 2 ${B(m`+ 3`)} = 5\).`,
            m`Undo \(\div 4\): multiply both sides by 4: \(${O(m`x`)} = 5 ${B(m`\times 4`)} = ${O(m`20`)}\).`,
            m`Check: \(20 \div 4 - 3 = 2\). Correct.`,
          ],
          answer: m`\(x = 20\)`,
        },
        {
          q: m`Solve \(10 - 3x = 22\).`,
          numbered: true,
          key: m`\(${B(m`\text{inverse operation, both sides}`)}\), \(${G(m`\text{sign of the }x\text{ term}`)}\).`,
          steps: [
            m`Subtract 10 from both sides: \(${G(m`-3x`)} = 22 ${B(m`- 10`)} = 12\).`,
            m`Divide both sides by \(-3\), keeping the sign: \(x = \dfrac{12}{${B(m`-3`)}} = -4\).`,
            m`Check: \(10 - 3 \times (-4) = 10 + 12 = 22\). Correct.`,
          ],
          answer: m`\(x = -4\)`,
        },
      ],
    },
    {
      id: "unknown-both-sides",
      title: "6.1 Unknowns on both sides",
      questionNs: [2],
      points: [
        m`Collect the \(x\) terms on one side and the numbers on the other.`,
        m`Move the smaller \(x\) term: in \(4x + 11 = 7x - 10\), subtract \(4x\) from both sides so the \(x\) term stays positive.`,
        m`A term changes sign when it moves to the other side, because you subtract it (or add it) on both sides.`,
      ],
      examples: [
        {
          q: m`Solve \(7x - 4 = 3x + 24\).`,
          numbered: true,
          key: m`\(${B(m`x\text{ terms}`)}\), \(${O(m`\text{numbers}`)}\).`,
          steps: [
            m`Subtract \(3x\) from both sides: \(${B(m`7x - 3x`)} - 4 = 24\), so \(${B(m`4x`)} - 4 = ${O(m`24`)}\).`,
            m`Add 4 to both sides: \(${B(m`4x`)} = ${O(m`24 + 4`)} = ${O(m`28`)}\).`,
            m`Divide both sides by 4: \(x = 7\).`,
            m`Check: left \(7 \times 7 - 4 = 45\), right \(3 \times 7 + 24 = 45\). Correct.`,
          ],
          answer: m`\(x = 7\)`,
        },
        {
          q: m`Solve \(9 - 2x = x + 21\).`,
          numbered: true,
          key: m`\(${B(m`x\text{ terms}`)}\), \(${O(m`\text{numbers}`)}\).`,
          steps: [
            m`The smaller \(x\) term is \(-2x\). Add \(2x\) to both sides: \(9 = ${B(m`x + 2x`)} + 21 = ${B(m`3x`)} + 21\).`,
            m`Subtract 21 from both sides: \(${O(m`9 - 21`)} = ${B(m`3x`)}\), so \(3x = -12\).`,
            m`Divide both sides by 3: \(x = -4\).`,
          ],
          answer: m`\(x = -4\)`,
        },
      ],
    },
    {
      id: "equations-with-brackets",
      title: "6.1 Equations with brackets",
      questionNs: [3],
      points: [
        "Expand the brackets first, then solve as before.",
        m`Multiply every term inside the bracket: \(5(2x - 3) = 10x - 15\).`,
        m`A minus sign in front of a bracket changes every sign inside: \(-2(x - 3) = -2x + 6\) and \(-(x - 2) = -x + 2\).`,
        m`If one bracket is the whole side, you may divide first: \(3(x + 4) = 27\) gives \(x + 4 = 9\).`,
      ],
      examples: [
        {
          q: m`Solve \(4(x - 1) = 2(x + 5)\).`,
          numbered: true,
          key: m`\(${B(m`\text{expanded terms}`)}\), \(${O(m`\text{solution}`)}\).`,
          steps: [
            m`Expand both brackets: \(${B(m`4x - 4`)} = ${B(m`2x + 10`)}\).`,
            m`Subtract \(2x\) from both sides: \(2x - 4 = 10\).`,
            m`Add 4 to both sides: \(2x = 14\), so \(${O(m`x = 7`)}\).`,
          ],
          answer: m`\(x = 7\)`,
        },
        {
          q: m`Solve \(7 - 2(x - 3) = 1\).`,
          numbered: true,
          key: m`\(${G(m`\text{sign change from the minus}`)}\), \(${B(m`\text{collected numbers}`)}\).`,
          steps: [
            m`Expand: \(-2 \times x = -2x\) and \(-2 \times (-3) = ${G(m`+6`)}\), so \(7 - 2x ${G(m`+ 6`)} = 1\).`,
            m`Collect the numbers: \(${B(m`13`)} - 2x = 1\).`,
            m`Subtract 13 from both sides: \(-2x = -12\). Divide by \(-2\): \(x = 6\).`,
          ],
          answer: m`\(x = 6\)`,
        },
      ],
    },
    {
      id: "equations-with-fractions",
      title: "6.1 Equations with fractions",
      questionNs: [4],
      points: [
        "Clear the fractions first: multiply every term on both sides by the lowest common multiple (LCM) of the denominators.",
        m`Put brackets round a numerator with two terms before you multiply: \(\dfrac{x - 2}{4} \times 12 = 3(x - 2)\).`,
        m`With one fraction on each side, cross-multiply: \(\dfrac{a}{b} = \dfrac{c}{d}\) gives \(ad = bc\).`,
        m`(E) If the unknown is in a denominator, multiply both sides by that denominator. Check the answer does not make any denominator zero.`,
      ],
      examples: [
        {
          q: m`Solve \(\dfrac{x}{2} + \dfrac{x}{3} = 10\).`,
          numbered: true,
          key: m`\(${B(m`\text{LCM of the denominators}`)}\), \(${O(m`\text{cleared terms}`)}\).`,
          steps: [
            m`The LCM of 2 and 3 is \(${B(m`6`)}\). Multiply every term by \(${B(m`6`)}\): \(${B(m`6`)} \times \dfrac{x}{2} + ${B(m`6`)} \times \dfrac{x}{3} = ${B(m`6`)} \times 10\).`,
            m`Simplify each term: \(${O(m`3x`)} + ${O(m`2x`)} = ${O(m`60`)}\).`,
            m`Collect: \(5x = 60\), so \(x = 12\).`,
          ],
          answer: m`\(x = 12\)`,
        },
        {
          q: m`Solve \(\dfrac{x + 2}{3} = \dfrac{x - 1}{2}\).`,
          numbered: true,
          key: m`\(${B(m`\text{cross-multiply}`)}\), \(${O(m`\text{brackets kept}`)}\).`,
          steps: [
            m`Cross-multiply: \(${B(m`2`)}${O(m`(x + 2)`)} = ${B(m`3`)}${O(m`(x - 1)`)}\).`,
            m`Expand: \(2x + 4 = 3x - 3\).`,
            m`Subtract \(2x\) and add 3: \(7 = x\).`,
          ],
          answer: m`\(x = 7\)`,
        },
        {
          q: m`(E) Solve \(\dfrac{x + 1}{3} - \dfrac{x - 2}{4} = 1\).`,
          numbered: true,
          key: m`\(${B(m`\text{LCM}`)}\), \(${G(m`\text{sign change from the minus}`)}\).`,
          steps: [
            m`The LCM of 3 and 4 is \(${B(m`12`)}\). Multiply every term by \(${B(m`12`)}\): \(4(x + 1) - 3(x - 2) = 12\).`,
            m`Expand. The minus in front of \(3(x - 2)\) changes both signs: \(4x + 4 - 3x ${G(m`+ 6`)} = 12\).`,
            m`Collect: \(x + 10 = 12\), so \(x = 2\).`,
          ],
          answer: m`\(x = 2\)`,
        },
      ],
    },
    {
      id: "forming-equations",
      title: "6.1 Forming and solving equations",
      questionNs: [5],
      points: [
        m`Choose a letter for the unknown and say what it stands for, for example "Let \(c\) be the price of a child ticket in dollars".`,
        "Write every other quantity in terms of that letter, then use the fact in the question to write an equation.",
        m`Useful facts: angles in a triangle add to \(180^\circ\), angles on a straight line add to \(180^\circ\), perimeter is the sum of all sides, mean = total ÷ number of values.`,
        "Answer the question that was asked, with units.",
      ],
      examples: [
        {
          q: m`The angles of a triangle are \(x^\circ\), \(2x^\circ\) and \((x + 40)^\circ\). Find \(x\).`,
          numbered: true,
          key: m`\(${B(m`\text{fact used}`)}\), \(${O(m`\text{equation}`)}\).`,
          steps: [
            m`Angles in a triangle add to \(${B(m`180^\circ`)}\): \(${O(m`x + 2x + x + 40 = 180`)}\).`,
            m`Collect: \(4x + 40 = 180\), so \(4x = 140\).`,
            m`Divide by 4: \(x = 35\). The angles are \(35^\circ\), \(70^\circ\) and \(75^\circ\), which add to \(180^\circ\).`,
          ],
          answer: m`\(x = 35\)`,
        },
        {
          q: "An adult ticket costs $5 more than a child ticket. 3 adult tickets and 4 child tickets cost $71. Find the price of a child ticket.",
          numbered: true,
          key: m`\(${B(m`\text{unknown}`)}\), \(${O(m`\text{equation}`)}\).`,
          steps: [
            m`Let \(${B(m`c`)}\) be the price of a child ticket in dollars. An adult ticket costs \(${B(m`c`)} + 5\).`,
            m`Total cost: \(${O(m`3(c + 5) + 4c = 71`)}\).`,
            m`Expand and collect: \(7c + 15 = 71\), so \(7c = 56\) and \(c = 8\).`,
            "Answer the question: a child ticket costs $8 (an adult ticket costs $13).",
          ],
          answer: "$8",
        },
      ],
    },
    {
      id: "mixed-exam-practice",
      title: "Mixed exam-style practice",
      questionNs: [6, 7, 8, 9, 10, 11, 12, 13],
      points: ["Total 25 marks. Suggested time: 30 minutes. Show all your working."],
    },
  ],

  questions: [
    {
      n: 1,
      instruction: "6.1 One-step and two-step equations. Solve each equation.",
      parts: [
        part("a", 1, m`\(3x = 21\)`, [m`Divide both sides by 3.`], "x = 7", "", undefined, 1),
        part("b", 1, m`\(\dfrac{x}{4} = 9\)`, [m`Multiply both sides by 4: \(x = 36\).`], "x = 36", "", undefined, 1),
        part("c", 1, m`\(x - 8 = -3\)`, [m`Add 8 to both sides: \(x = -3 + 8 = 5\).`], "x = 5", "", undefined, 1),
        part("d", 2, m`\(5x + 7 = 42\)`, [m`\(5x = 35\), so \(x = 7\).`], "x = 7", "", undefined, 2),
        part("e", 2, m`\(6 - 2x = 14\)`, [m`\(-2x = 8\), so \(x = -4\).`], "x = -4", "", undefined, 2),
        part("f", 2, m`\(\dfrac{x}{3} - 5 = 2\)`, [m`\(\dfrac{x}{3} = 7\), so \(x = 21\).`], "x = 21", "", undefined, 2),
        part("g", 2, m`\(7x + 4 = 1\)`, [m`\(7x = -3\), so \(x = -\tfrac37\).`], "x = -3/7", "", undefined, 2),
        part("h", 2, m`\(\dfrac{2x}{5} + 1 = 9\)`, [m`\(\dfrac{2x}{5} = 8\), so \(2x = 40\) and \(x = 20\).`], "x = 20", "", undefined, 2),
      ],
    },
    {
      n: 2,
      instruction: "6.1 Unknowns on both sides. Solve each equation.",
      parts: [
        part("a", 2, m`\(5x + 3 = 2x + 18\)`, [m`\(3x + 3 = 18\), so \(3x = 15\).`], "x = 5", "", undefined, 2),
        part("b", 2, m`\(7x - 4 = 3x + 16\)`, [m`\(4x - 4 = 16\), so \(4x = 20\).`], "x = 5", "", undefined, 2),
        part("c", 2, m`\(9 - 2x = x + 21\)`, [m`\(9 = 3x + 21\), so \(3x = -12\).`], "x = -4", "", undefined, 2),
        part("d", 2, m`\(4x + 11 = 7x - 10\)`, [m`\(11 = 3x - 10\), so \(3x = 21\).`], "x = 7", "", undefined, 2),
        part("e", 2, m`\(3 - 5x = 15 - 2x\)`, [m`\(3 = 15 + 3x\), so \(3x = -12\).`], "x = -4", "", undefined, 2),
        part("f", 2, m`\(6x - 1 = 2x + 9\)`, [m`\(4x = 10\), so \(x = \tfrac{10}{4} = \tfrac52\).`], "x = 5/2 (2.5)", "", undefined, 2),
        part(
          "g",
          3,
          m`Spot the mistake. Ravi solved \(8x - 3 = 5x + 12\) like this: \(8x - 5x = 12 - 3\), so \(3x = 9\) and \(x = 3\). Describe his mistake and find the correct solution.`,
          [
            m`When \(-3\) moves to the right side, he must add 3 to both sides, not subtract: \(3x = 12 + 3 = 15\).`,
            m`So \(x = 5\). Check: \(8 \times 5 - 3 = 37\) and \(5 \times 5 + 12 = 37\).`,
          ],
          "He subtracted 3 instead of adding 3; x = 5",
          "",
          undefined,
          3,
        ),
      ],
    },
    {
      n: 3,
      instruction: "6.1 Equations with brackets. Solve each equation.",
      parts: [
        part("a", 2, m`\(3(x + 4) = 27\)`, [m`Divide by 3: \(x + 4 = 9\).`], "x = 5", "", undefined, 2),
        part("b", 2, m`\(5(2x - 3) = 45\)`, [m`Divide by 5: \(2x - 3 = 9\), so \(2x = 12\).`], "x = 6", "", undefined, 2),
        part("c", 2, m`\(4(x - 1) = 2(x + 5)\)`, [m`\(4x - 4 = 2x + 10\), so \(2x = 14\).`], "x = 7", "", undefined, 2),
        part("d", 2, m`\(2(3x + 1) - 5 = 15\)`, [m`\(6x + 2 - 5 = 15\), so \(6x - 3 = 15\) and \(6x = 18\).`], "x = 3", "", undefined, 2),
        part("e", 2, m`\(7 - 2(x - 3) = 1\)`, [m`\(7 - 2x + 6 = 1\), so \(13 - 2x = 1\) and \(-2x = -12\).`], "x = 6", "", undefined, 3),
        part("f", 3, m`\(3(2x - 1) - 2(x + 4) = 21\)`, [m`\(6x - 3 - 2x - 8 = 21\), so \(4x - 11 = 21\) and \(4x = 32\).`], "x = 8", "", undefined, 3),
        part("g", 3, m`\(5(x + 2) = 3(x - 4)\)`, [m`\(5x + 10 = 3x - 12\), so \(2x = -22\).`], "x = -11", "", undefined, 3),
        part(
          "h",
          3,
          m`Spot the mistake. Mia solved \(6 - (x - 2) = 3\) like this: \(6 - x - 2 = 3\), so \(4 - x = 3\) and \(x = 1\). Describe her mistake and find the correct solution.`,
          [m`The minus in front of the bracket changes both signs: \(-(x - 2) = -x + 2\), not \(-x - 2\).`, m`\(6 - x + 2 = 3\), so \(8 - x = 3\) and \(x = 5\).`],
          "−(x − 2) = −x + 2, not −x − 2; x = 5",
          "",
          undefined,
          3,
        ),
      ],
    },
    {
      n: 4,
      instruction: "6.1 Equations with fractions. Solve each equation.",
      parts: [
        part("a", 2, m`\(\dfrac{x + 3}{4} = 5\)`, [m`Multiply by 4: \(x + 3 = 20\).`], "x = 17", "", undefined, 2),
        part("b", 2, m`\(\dfrac{2x - 1}{3} = 7\)`, [m`Multiply by 3: \(2x - 1 = 21\), so \(2x = 22\).`], "x = 11", "", undefined, 2),
        part("c", 2, m`\(\dfrac{x}{2} + \dfrac{x}{3} = 10\)`, [m`Multiply by 6: \(3x + 2x = 60\), so \(5x = 60\).`], "x = 12", "", undefined, 3),
        part("d", 3, m`\(\dfrac{x + 2}{3} = \dfrac{x - 1}{2}\)`, [m`Cross-multiply: \(2(x + 2) = 3(x - 1)\), so \(2x + 4 = 3x - 3\).`], "x = 7", "", undefined, 3),
        part("e", 2, m`\(\dfrac{x}{4} - \dfrac{x}{6} = 3\)`, [m`Multiply by 12: \(3x - 2x = 36\).`], "x = 36", "", undefined, 3),
        part("f", 3, m`\(\dfrac{3x}{4} - 2 = \dfrac{x}{2}\)`, [m`Multiply by 4: \(3x - 8 = 2x\).`], "x = 8", "", undefined, 3),
        part(
          "g",
          3,
          m`(E) \(\dfrac{x + 1}{3} - \dfrac{x - 2}{4} = 1\)`,
          [m`Multiply by 12: \(4(x + 1) - 3(x - 2) = 12\).`, m`\(4x + 4 - 3x + 6 = 12\), so \(x + 10 = 12\).`],
          "x = 2",
          "",
          undefined,
          3,
        ),
        part("h", 2, m`(E) \(\dfrac{12}{x + 1} = 3\)`, [m`Multiply by \((x + 1)\): \(12 = 3(x + 1)\), so \(x + 1 = 4\).`], "x = 3", "", undefined, 2),
        part(
          "i",
          3,
          m`(E) \(\dfrac{5}{2x - 1} = \dfrac{2}{x + 1}\)`,
          [m`Cross-multiply: \(5(x + 1) = 2(2x - 1)\), so \(5x + 5 = 4x - 2\).`, m`\(x = -7\). Check: \(\tfrac{5}{-15} = -\tfrac13\) and \(\tfrac{2}{-6} = -\tfrac13\).`],
          "x = -7",
          "",
          undefined,
          3,
        ),
      ],
    },
    {
      n: 5,
      instruction: "6.1 Forming and solving equations. Write an equation, then solve it.",
      parts: [
        part("a", 2, "I think of a number, multiply it by 4 and subtract 7. The answer is 29. Find the number.", [m`Let the number be \(n\): \(4n - 7 = 29\), so \(4n = 36\).`], "9", "", undefined, 2),
        part(
          "b",
          3,
          m`The angles of a triangle are \(x^\circ\), \(3x^\circ\) and \((x + 25)^\circ\). Find the largest angle.`,
          [m`\(x + 3x + x + 25 = 180\), so \(5x + 25 = 180\) and \(5x = 155\).`, m`\(x = 31\). The angles are \(31^\circ\), \(93^\circ\) and \(56^\circ\).`],
          "93°",
          "",
          undefined,
          3,
        ),
        part(
          "c",
          3,
          m`A rectangle has length \((3x - 2)\) cm and width \((x + 4)\) cm. Its perimeter is 52 cm. Find \(x\) and the area of the rectangle.`,
          [m`\(2(3x - 2) + 2(x + 4) = 52\), so \(8x + 4 = 52\) and \(x = 6\).`, m`Length 16 cm, width 10 cm, area \(16 \times 10 = 160\).`],
          "x = 6; area = 160 cm²",
          "",
          undefined,
          4,
        ),
        part(
          "d",
          3,
          "An adult ticket costs $6 more than a child ticket. 2 adult tickets and 5 child tickets cost $54. Find the price of each ticket.",
          [m`Let a child ticket cost \(c\): \(2(c + 6) + 5c = 54\), so \(7c + 12 = 54\).`, m`\(7c = 42\), so \(c = 6\). An adult ticket costs \(6 + 6 = 12\).`],
          "Child $6, adult $12",
          "",
          undefined,
          4,
        ),
        part(
          "e",
          3,
          "Dara is three times as old as Lina. In 5 years, the sum of their ages will be 46. Find their ages now.",
          [m`Let Lina be \(L\) years old, so Dara is \(3L\). In 5 years: \((3L + 5) + (L + 5) = 46\).`, m`\(4L + 10 = 46\), so \(L = 9\). Dara is 27.`],
          "Lina 9, Dara 27",
          "",
          undefined,
          4,
        ),
        part(
          "f",
          2,
          "The sum of three consecutive whole numbers is 84. Find the numbers.",
          [m`Let the numbers be \(n\), \(n + 1\), \(n + 2\): \(3n + 3 = 84\), so \(n = 27\).`],
          "27, 28, 29",
          "",
          undefined,
          3,
        ),
        part(
          "g",
          3,
          m`The mean of \(2x\), \((x + 5)\) and \((3x - 2)\) is 15. Find \(x\).`,
          [m`Total \(= 3 \times 15 = 45\): \(2x + x + 5 + 3x - 2 = 45\).`, m`\(6x + 3 = 45\), so \(6x = 42\).`],
          "x = 7",
          "",
          undefined,
          3,
        ),
      ],
    },
    {
      n: 6,
      parts: [part("•", 2, m`Solve \(7x - 9 = 3x + 15\).`, [m`\(4x = 24\)`], "x = 6", "", undefined, 2)],
    },
    {
      n: 7,
      parts: [part("•", 3, m`Solve \(3(2x + 5) = 4(x - 1) + 25\).`, [m`\(6x + 15 = 4x + 21\), so \(2x = 6\).`], "x = 3", "", undefined, 3)],
    },
    {
      n: 8,
      parts: [part("•", 3, m`Solve \(\dfrac{5x - 3}{4} = 2x - 3\).`, [m`Multiply by 4: \(5x - 3 = 8x - 12\), so \(9 = 3x\).`], "x = 3", "", undefined, 3)],
    },
    {
      n: 9,
      parts: [part("•", 3, m`Solve \(\dfrac{x}{3} + \dfrac{x - 1}{2} = 7\).`, [m`Multiply by 6: \(2x + 3(x - 1) = 42\), so \(5x - 3 = 42\) and \(5x = 45\).`], "x = 9", "", undefined, 3)],
    },
    {
      n: 10,
      ctx: [m`Three angles on a straight line are \((3x + 10)^\circ\), \((2x - 5)^\circ\) and \((x + 25)^\circ\).`],
      parts: [
        part("•", 3, m`Find \(x\).`, [m`Angles on a straight line add to \(180^\circ\): \(6x + 30 = 180\), so \(6x = 150\).`, m`\(x = 25\). The angles are \(85^\circ\), \(45^\circ\) and \(50^\circ\).`], "x = 25", "", undefined, 3),
      ],
    },
    {
      n: 11,
      ctx: ["A taxi charges a fixed $3 plus $1.50 for each kilometre. A trip costs $18."],
      parts: [
        part("•", 3, "Write an equation and solve it to find the length of the trip.", [m`Let the trip be \(d\) km: \(3 + 1.5d = 18\).`, m`\(1.5d = 15\), so \(d = 10\).`], "10 km", "", undefined, 3),
      ],
    },
    {
      n: 12,
      parts: [
        part(
          "•",
          4,
          m`(E) Solve \(\dfrac{2x + 1}{3} - \dfrac{x - 4}{5} = 3\).`,
          [m`Multiply by 15: \(5(2x + 1) - 3(x - 4) = 45\).`, m`\(10x + 5 - 3x + 12 = 45\), so \(7x + 17 = 45\) and \(7x = 28\).`],
          "x = 4",
          "",
          undefined,
          4,
        ),
      ],
    },
    {
      n: 13,
      ctx: [m`A square has sides of \((x + 3)\) cm. A rectangle has length \((3x - 1)\) cm and width 2 cm. The square and the rectangle have the same perimeter.`],
      parts: [
        part(
          "•",
          4,
          m`Find \(x\) and the area of the square.`,
          [m`\(4(x + 3) = 2(3x - 1) + 2 \times 2\), so \(4x + 12 = 6x + 2\).`, m`\(10 = 2x\), so \(x = 5\). Side \(= 8\) cm, area \(= 64\).`],
          "x = 5; area = 64 cm²",
          "",
          undefined,
          4,
        ),
      ],
    },
  ],
};

// ─── Answer checks (web Check button), keyed by question number + part letter ──
const num = (values: number[], extra: Partial<Extract<AnswerCheckSpec, { kind: "num" }>> = {}): AnswerCheckSpec => ({ kind: "num", values, ...extra });

const CHECKS: Record<string, AnswerCheckSpec> = {
  "1a": num([7]),
  "1b": num([36]),
  "1c": num([5]),
  "1d": num([7]),
  "1e": num([-4]),
  "1f": num([21]),
  "1g": num([-3 / 7], { hint: "Type a fraction such as -3/7." }),
  "1h": num([20]),
  "2a": num([5]),
  "2b": num([5]),
  "2c": num([-4]),
  "2d": num([7]),
  "2e": num([-4]),
  "2f": num([5 / 2]),
  "2g": num([5], { hint: "Type the correct value of x." }),
  "3a": num([5]),
  "3b": num([6]),
  "3c": num([7]),
  "3d": num([3]),
  "3e": num([6]),
  "3f": num([8]),
  "3g": num([-11]),
  "3h": num([5], { hint: "Type the correct value of x." }),
  "4a": num([17]),
  "4b": num([11]),
  "4c": num([12]),
  "4d": num([7]),
  "4e": num([36]),
  "4f": num([8]),
  "4g": num([2]),
  "4h": num([3]),
  "4i": num([-7]),
  "5a": num([9]),
  "5b": num([93], { hint: "Type the largest angle in degrees." }),
  "5c": num([6, 160], { ordered: true, hint: "Type x, then the area in cm², separated by a comma." }),
  "5d": num([6, 12], { ordered: true, hint: "Type the child price, then the adult price, separated by a comma." }),
  "5e": num([9, 27], { ordered: true, hint: "Type Lina's age, then Dara's, separated by a comma." }),
  "5f": num([27, 28, 29], { ordered: true, hint: "Type the three numbers in order, separated by commas." }),
  "5g": num([7]),
  "6": num([6]),
  "7": num([3]),
  "8": num([3]),
  "9": num([9]),
  "10": num([25]),
  "11": num([10], { hint: "Type the length in km." }),
  "12": num([4]),
  "13": num([5, 64], { ordered: true, hint: "Type x, then the area in cm², separated by a comma." }),
};

for (const q of paper.questions)
  for (const p of q.parts) {
    const c = CHECKS[`${q.n}${p.l === "•" ? "" : p.l}`];
    if (c) p.check = c;
  }

export default paper;
