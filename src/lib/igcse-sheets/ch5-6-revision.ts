import type { AiReviewPaper } from "@/lib/ai-review-papers/types";
import { part } from "@/lib/ai-review-papers/build";
import type { AnswerCheckSpec } from "@/lib/answer-check";

const m = String.raw;

// Colours for step-by-step worked examples (KaTeX \textcolor). Each example's key says what each colour marks.
const B = (s: string) => m`\textcolor{#2563eb}{${s}}`; // blue
const O = (s: string) => m`\textcolor{#ea580c}{${s}}`; // orange
const G = (s: string) => m`\textcolor{#059669}{${s}}`; // green

// Herrington Grade 9 IGCSE: Revision Pack for Chapters 5 and 6 (from the printed class pack).
// Interleaved: each section's vocabulary, explanation and solved examples, then its practice,
// then a mixed exam-style practice at the end.

const paper: AiReviewPaper = {
  slug: "ch5-6-revision",
  session: 1,
  topic: "Fractions, percentages, standard form, equations, factorising and formulae",
  title: "Revision Pack: Chapters 5 and 6",
  subtitle: "Revision Sheet",
  minutes: 120,
  lessonAnchor: "",
  layout: "interleaved",
  frame: {
    heroCourse: "Grade 9 Cambridge IGCSE Mathematics",
    sheetCourse: "Cambridge IGCSE Mathematics 0580",
    sheetLevel: "Grade 9 Revision: Chapters 5 and 6",
    note: "Revise one topic at a time: learn the vocabulary, read the explanation, cover and retry the solved examples, then do the practice. Type each answer and press Check; tap Show Answer for the worked solution.",
    instructions: [
      "Revise one topic at a time: vocabulary, explanation, solved examples, then practice.",
      "Try every question without a calculator first, and show your working.",
      "On the website, type each answer in the box and press Check. Use Show Answer for the worked solution.",
      "(E) marks Extended content.",
    ],
    backHref: "/courses/herrington-g9-igcse-math",
    backLabel: "← Back to course",
  },

  explain: [
    {
      id: "revisiting-fractions",
      title: "5.1 Revisiting fractions",
      questionNs: [1],
      table: {
        head: ["Key vocabulary", "Meaning"],
        rows: [
          ["Numerator", "The top number of a fraction"],
          ["Denominator", "The bottom number of a fraction"],
          ["Equivalent fractions", m`Fractions with the same value, such as \(\tfrac12\) and \(\tfrac48\)`],
          ["Simplest form", "No number except 1 divides both numerator and denominator"],
          ["Improper fraction", m`Numerator is greater than or equal to the denominator, such as \(\tfrac94\)`],
          ["Mixed number", m`A whole number and a fraction, such as \(2\tfrac14\)`],
        ],
      },
      points: [
        "To make an equivalent fraction, multiply or divide the top and bottom by the same non-zero number.",
        "To simplify, divide the top and bottom by their highest common factor (HCF).",
        "To change a mixed number to an improper fraction, multiply the whole number by the denominator, then add the numerator.",
        "To compare fractions, rewrite them with a common denominator.",
      ],
      examples: [
        {
          q: m`Simplify \(\dfrac{84}{126}\).`,
          numbered: true,
          key: m`\(${B(m`\text{HCF}`)}\) is what you divide by; \(${O(m`\text{result}`)}\) is the simplified fraction.`,
          steps: [
            m`Write each number as a product of primes: \(84 = 2^2 \times 3 \times 7\) and \(126 = 2 \times 3^2 \times 7\).`,
            m`The HCF uses the shared primes with the lower powers: \(2 \times 3 \times 7 = ${B(m`42`)}\).`,
            m`Divide the top and the bottom by the HCF: \(\dfrac{84 \div ${B(m`42`)}}{126 \div ${B(m`42`)}} = \dfrac{${O(m`2`)}}{${O(m`3`)}}\).`,
            "Check: 2 and 3 have no common factor except 1, so the fraction is in simplest form.",
          ],
          answer: m`\(\tfrac23\)`,
        },
        {
          q: m`Write \(3\tfrac47\) as an improper fraction, and \(\tfrac{47}{9}\) as a mixed number.`,
          numbered: true,
          key: m`\(${B(m`\text{whole number}`)}\), \(${G(m`\text{numerator}`)}\), \(${O(m`\text{denominator}`)}\).`,
          steps: [
            m`Multiply the whole number by the denominator: \(${B(m`3`)} \times ${O(m`7`)} = 21\).`,
            m`Add the numerator: \(21 + ${G(m`4`)} = 25\). Keep the same denominator: \(${B(m`3`)}\tfrac{${G(m`4`)}}{${O(m`7`)}} = \dfrac{25}{${O(m`7`)}}\).`,
            m`For \(\tfrac{47}{9}\), divide the top by the bottom: \(47 \div ${O(m`9`)} = ${B(m`5`)}\) remainder \(${G(m`2`)}\).`,
            m`The quotient is the whole number and the remainder goes over the same denominator: \(\tfrac{47}{9} = ${B(m`5`)}\tfrac{${G(m`2`)}}{${O(m`9`)}}\).`,
          ],
          answer: m`\(\tfrac{25}{7}\) and \(5\tfrac29\)`,
        },
        {
          q: m`Write \(\tfrac58,\ \tfrac{7}{12},\ \tfrac23\) in ascending order.`,
          numbered: true,
          key: m`\(${B(m`\text{common denominator}`)}\), \(${O(m`\text{new numerators}`)}\).`,
          steps: [
            m`Find the lowest common denominator of 8, 12 and 3: the smallest number all three divide into is \(${B(m`24`)}\).`,
            m`Rewrite each fraction over \(${B(m`24`)}\): \(\tfrac58 = \tfrac{5 \times 3}{8 \times 3} = \tfrac{${O(m`15`)}}{${B(m`24`)}}\), \(\tfrac{7}{12} = \tfrac{${O(m`14`)}}{${B(m`24`)}}\), \(\tfrac23 = \tfrac{${O(m`16`)}}{${B(m`24`)}}\).`,
            m`With the same denominator, compare the numerators: \(${O(m`14`)} < ${O(m`15`)} < ${O(m`16`)}\).`,
            "Write the original fractions in that order.",
          ],
          answer: m`\(\tfrac{7}{12},\ \tfrac58,\ \tfrac23\)`,
        },
      ],
    },
    {
      id: "operations-on-fractions",
      title: "5.2 Operations on fractions",
      questionNs: [2],
      table: {
        head: ["Key vocabulary / operation", "Meaning / method"],
        rows: [
          ["Lowest common denominator", "The smallest number that all the denominators divide into"],
          ["Reciprocal", m`The fraction turned upside down; the reciprocal of \(\tfrac35\) is \(\tfrac53\)`],
          ["Cancelling", "Dividing a numerator and a denominator by a common factor before multiplying"],
          ["Order of operations", "Brackets, indices, then division and multiplication, then addition and subtraction"],
          ["Add or subtract", "Use a common denominator, then add or subtract the numerators"],
          ["Multiply", "Cancel if possible, then multiply tops and multiply bottoms"],
          ["Divide", "Multiply by the reciprocal of the second fraction"],
          ["Fraction of an amount", "Divide by the denominator, then multiply by the numerator"],
        ],
      },
      points: ["Change mixed numbers to improper fractions before you calculate."],
      examples: [
        {
          q: m`Work out \(2\tfrac13 + 1\tfrac34\).`,
          numbered: true,
          key: m`\(${B(m`\text{common denominator}`)}\), \(${O(m`\text{numerators}`)}\), \(${G(m`\text{whole number}`)}\).`,
          steps: [
            m`Change mixed numbers to improper fractions: \(2\tfrac13 = \tfrac73\) and \(1\tfrac34 = \tfrac74\).`,
            m`The lowest common denominator of 3 and 4 is \(${B(m`12`)}\): \(\tfrac{7 \times 4}{3 \times 4} + \tfrac{7 \times 3}{4 \times 3} = \tfrac{${O(m`28`)}}{${B(m`12`)}} + \tfrac{${O(m`21`)}}{${B(m`12`)}}\).`,
            m`Add the numerators only; the denominator stays \(${B(m`12`)}\): \(\tfrac{${O(m`28`)} + ${O(m`21`)}}{${B(m`12`)}} = \tfrac{49}{${B(m`12`)}}\).`,
            m`Change back to a mixed number: \(49 \div 12 = ${G(m`4`)}\) remainder 1, so \(${G(m`4`)}\tfrac{1}{12}\).`,
          ],
          answer: m`\(4\tfrac{1}{12}\)`,
        },
        {
          q: m`Work out \(\tfrac{8}{15} \times \tfrac{25}{32}\).`,
          numbered: true,
          key: m`\(${B(m`\text{first cancel (by 8)}`)}\), \(${O(m`\text{second cancel (by 5)}`)}\).`,
          steps: [
            m`Cancel \(${B(m`8`)}\) with \(${B(m`32`)}\) (divide both by 8): \(\tfrac{${B(m`1`)}}{15} \times \tfrac{25}{${B(m`4`)}}\).`,
            m`Cancel \(${O(m`25`)}\) with \(${O(m`15`)}\) (divide both by 5): \(\tfrac{1}{${O(m`3`)}} \times \tfrac{${O(m`5`)}}{4}\).`,
            m`Multiply tops and multiply bottoms: \(\tfrac{1 \times 5}{3 \times 4} = \tfrac{5}{12}\).`,
          ],
          answer: m`\(\tfrac{5}{12}\)`,
        },
        {
          q: m`Work out \(3\tfrac12 \div 1\tfrac34\).`,
          numbered: true,
          key: m`\(${B(m`\text{reciprocal}`)}\) of the second fraction.`,
          steps: [
            m`Change to improper fractions: \(\tfrac72 \div \tfrac74\).`,
            m`Keep the first fraction, change \(\div\) to \(\times\), and flip the second: \(\tfrac72 \times ${B(m`\tfrac47`)}\).`,
            m`Cancel 7 with 7, and 2 with 4: \(\tfrac{1}{1} \times \tfrac{2}{1} = 2\).`,
          ],
          answer: "2",
        },
        {
          q: m`Work out \(\left(\tfrac23 - \tfrac14\right) \div \tfrac56\).`,
          numbered: true,
          key: m`\(${B(m`\text{brackets result}`)}\), \(${O(m`\text{reciprocal}`)}\).`,
          steps: [
            m`Brackets first, with common denominator 12: \(\tfrac{8}{12} - \tfrac{3}{12} = ${B(m`\tfrac{5}{12}`)}\).`,
            m`Divide by multiplying by the reciprocal: \(${B(m`\tfrac{5}{12}`)} \times ${O(m`\tfrac65`)}\).`,
            m`Cancel 5 with 5, and 6 with 12: \(\tfrac{1}{2} \times \tfrac{1}{1} = \tfrac12\).`,
          ],
          answer: m`\(\tfrac12\)`,
        },
      ],
    },
    {
      id: "percentages",
      title: "5.3 Percentages",
      questionNs: [3],
      table: {
        head: ["Key vocabulary", "Meaning"],
        rows: [
          ["Percentage", "A number of parts out of 100"],
          ["Multiplier", "The decimal you multiply by to make a percentage change"],
          ["Profit and loss", "Money gained or lost, usually as a percentage of the cost price"],
          ["Discount", "A reduction in price"],
          ["Reverse percentage", "Finding the original value from the value after a change"],
        ],
      },
      points: [
        m`Percentage to decimal: divide by 100. So \(35\% = 0.35 = \tfrac{7}{20}\).`,
        m`A as a percentage of B: \(\dfrac{A}{B} \times 100\).`,
        "An increase of 12% has multiplier 1.12. A decrease of 12% has multiplier 0.88.",
        "To find the original value, divide the new value by the multiplier.",
        m`Percentage change, where the change is compared with the original value: \[\text{percentage change} = \frac{\text{change}}{\text{original}} \times 100\]`,
      ],
      examples: [
        {
          q: "Find 35% of 480.",
          numbered: true,
          key: m`\(${B(m`\text{decimal}`)}\), \(${O(m`\text{amount}`)}\).`,
          steps: [m`Change the percentage to a decimal: \(35 \div 100 = ${B(m`0.35`)}\).`, m`Multiply: \(${B(m`0.35`)} \times ${O(m`480`)} = 168\).`],
          answer: "168",
        },
        {
          q: "A price rises from $80 to $92. Find the percentage increase.",
          numbered: true,
          key: m`\(${B(m`\text{change}`)}\), \(${O(m`\text{original}`)}\).`,
          steps: [
            m`Find the change: \(92 - ${O(m`80`)} = ${B(m`12`)}\).`,
            m`Compare the change with the original value: \(\dfrac{${B(m`12`)}}{${O(m`80`)}} \times 100 = 15\).`,
          ],
          answer: "15%",
        },
        {
          q: "Decrease $250 by 12%.",
          numbered: true,
          key: m`\(${B(m`\text{multiplier}`)}\).`,
          steps: [m`A decrease of 12% leaves \(100\% - 12\% = 88\%\), so the multiplier is \(${B(m`0.88`)}\).`, m`Multiply: \(250 \times ${B(m`0.88`)} = 220\).`],
          answer: "$220",
        },
        {
          q: "After a 20% discount, shoes cost $64. Find the original price.",
          numbered: true,
          key: m`\(${B(m`\text{multiplier}`)}\), \(${O(m`\text{new price}`)}\).`,
          steps: [
            m`After a 20% discount you pay 80% of the price, so the multiplier is \(${B(m`0.8`)}\).`,
            m`Original \(\times ${B(m`0.8`)} = ${O(m`64`)}\). Undo the multiplication by dividing: \(${O(m`64`)} \div ${B(m`0.8`)} = 80\).`,
            m`Check: \(80 \times 0.8 = 64\). Do not take 20% of $64: the 20% is of the original price.`,
          ],
          answer: "$80",
        },
      ],
    },
    {
      id: "standard-form",
      title: "5.4 Standard form",
      questionNs: [4],
      table: {
        head: ["Key vocabulary", "Meaning"],
        rows: [
          ["Standard form", m`A number written as \(a \times 10^n\), where \(1 \le a < 10\) and \(n\) is an integer`],
          ["Index (power)", "The small raised number showing how many times the base is multiplied by itself"],
          ["Ordinary number", "A number written out in full"],
        ],
      },
      points: [
        m`Large numbers have a positive power: \(3000 = 3 \times 10^3\).`,
        m`Numbers between 0 and 1 have a negative power: \(0.003 = 3 \times 10^{-3}\).`,
        "To multiply or divide, work with the number parts and the powers of 10 separately. Add powers when multiplying and subtract them when dividing.",
        "To add or subtract, first write both numbers with the same power of 10.",
        "Always check that the final number part is at least 1 and less than 10.",
      ],
      examples: [
        {
          q: "Write 45 200 000 and 0.000 306 in standard form.",
          numbered: true,
          key: m`\(${B(m`a`)}\) is between 1 and 10; \(${O(m`n`)}\) counts the places the point moves.`,
          steps: [
            m`Put the point after the first non-zero digit: \(${B(m`4.52`)}\). The point moves 7 places, and the number is large, so \(${O(m`n = 7`)}\): \(${B(m`4.52`)} \times 10^{${O(m`7`)}}\).`,
            m`For 0.000 306 the first non-zero digit gives \(${B(m`3.06`)}\). The point moves 4 places, and the number is less than 1, so \(${O(m`n = -4`)}\): \(${B(m`3.06`)} \times 10^{${O(m`-4`)}}\).`,
          ],
          answer: m`\(4.52 \times 10^7\) and \(3.06 \times 10^{-4}\)`,
        },
        {
          q: m`Work out \((3 \times 10^5) \times (4 \times 10^{-2})\).`,
          numbered: true,
          key: m`\(${B(m`\text{number parts}`)}\), \(${O(m`\text{powers of 10}`)}\).`,
          steps: [
            m`Group the parts: \((${B(m`3`)} \times ${B(m`4`)}) \times (${O(m`10^5`)} \times ${O(m`10^{-2}`)})\).`,
            m`Multiply the numbers and add the powers: \(${B(m`12`)} \times 10^{${O(m`5 + (-2)`)}} = ${B(m`12`)} \times 10^{${O(m`3`)}}\).`,
            m`12 is not between 1 and 10: \(12 = 1.2 \times 10^1\), so the answer is \(1.2 \times 10^{3 + 1} = 1.2 \times 10^4\).`,
          ],
          answer: m`\(1.2 \times 10^4\)`,
        },
        {
          q: m`Work out \((8.4 \times 10^7) \div (2.1 \times 10^3)\).`,
          numbered: true,
          key: m`\(${B(m`\text{number parts}`)}\), \(${O(m`\text{powers of 10}`)}\).`,
          steps: [
            m`Divide the numbers: \(${B(m`8.4 \div 2.1 = 4`)}\).`,
            m`Subtract the powers: \(10^{${O(m`7 - 3`)}} = 10^{${O(m`4`)}}\).`,
            m`\(${B(m`4`)} \times 10^{${O(m`4`)}}\): 4 is between 1 and 10, so this is in standard form.`,
          ],
          answer: m`\(4 \times 10^4\)`,
        },
        {
          q: m`Work out \(5.6 \times 10^4 + 7 \times 10^3\).`,
          numbered: true,
          key: m`\(${B(m`\text{rewritten term}`)}\) with the same power \(${O(m`10^4`)}\).`,
          steps: [
            m`Write both with the same power of 10: \(7 \times 10^3 = ${B(m`0.7`)} \times ${O(m`10^4`)}\).`,
            m`Add the number parts: \(5.6 + ${B(m`0.7`)} = 6.3\).`,
            m`Keep the power: \(6.3 \times ${O(m`10^4`)}\).`,
          ],
          answer: m`\(6.3 \times 10^4\)`,
        },
      ],
    },
    {
      id: "solving-equations",
      title: "6.1 Solving equations",
      questionNs: [5],
      table: {
        head: ["Key vocabulary", "Meaning"],
        rows: [
          ["Expression", m`Terms with no equals sign, such as \(3x + 5\)`],
          ["Equation", "A statement that two expressions are equal"],
          ["Solve", "Find the value of the unknown that makes the equation true"],
          ["Inverse operation", "The operation that undoes another, such as subtraction for addition"],
          ["Like terms", "Terms with the same letters and powers"],
          ["Expand", "Multiply out brackets"],
        ],
      },
      points: [
        "Step 1: remove fractions by multiplying every term by the lowest common denominator.",
        "Step 2: expand any brackets.",
        "Step 3: collect the unknown on one side and the numbers on the other.",
        "Step 4: divide by the coefficient of the unknown.",
        "Step 5: substitute your answer back to check it.",
      ],
      examples: [
        {
          q: m`Solve \(5x - 7 = 18\).`,
          numbered: true,
          key: m`\(${B(m`\text{done to both sides}`)}\).`,
          steps: [m`Undo \(-7\) by adding 7 to both sides: \(5x = 18 ${B(m`+ 7`)} = 25\).`, m`Undo \(\times 5\) by dividing both sides by 5: \(x = 25 ${B(m`\div 5`)} = 5\).`, m`Check: \(5(5) - 7 = 18\). ✓`],
          answer: m`\(x = 5\)`,
        },
        {
          q: m`Solve \(7x + 4 = 3x + 24\).`,
          numbered: true,
          key: m`\(${B(m`x\text{ terms}`)}\), \(${O(m`\text{numbers}`)}\).`,
          steps: [
            m`Subtract \(3x\) from both sides to collect the \(x\) terms on the left: \(${B(m`7x - 3x`)} + 4 = 24\), so \(${B(m`4x`)} + 4 = 24\).`,
            m`Subtract 4 from both sides: \(${B(m`4x`)} = ${O(m`24 - 4`)} = ${O(m`20`)}\).`,
            m`Divide by 4: \(x = 5\).`,
            m`Check: \(7(5) + 4 = 39\) and \(3(5) + 24 = 39\). ✓`,
          ],
          answer: m`\(x = 5\)`,
        },
        {
          q: m`Solve \(3(2x - 1) = 4(x + 3)\).`,
          numbered: true,
          key: m`\(${B(m`x\text{ terms}`)}\), \(${O(m`\text{numbers}`)}\).`,
          steps: [
            m`Expand both brackets: \(${B(m`6x`)} ${O(m`- 3`)} = ${B(m`4x`)} ${O(m`+ 12`)}\).`,
            m`Collect \(x\) on the left and numbers on the right: \(${B(m`6x - 4x`)} = ${O(m`12 + 3`)}\), so \(2x = 15\).`,
            m`Divide by 2: \(x = 7.5\).`,
            m`Check: \(3(15 - 1) = 42\) and \(4(7.5 + 3) = 42\). ✓`,
          ],
          answer: m`\(x = 7.5\)`,
        },
        {
          q: m`Solve \(\dfrac{x + 2}{3} + \dfrac{x + 1}{4} = 5\).`,
          numbered: true,
          key: m`\(${B(m`\text{LCD} = 12`)}\) multiplies every term.`,
          steps: [
            m`The lowest common denominator of 3 and 4 is 12. Multiply every term by \(${B(m`12`)}\): \(${B(m`12`)} \times \dfrac{x + 2}{3} = 4(x + 2)\), \(${B(m`12`)} \times \dfrac{x + 1}{4} = 3(x + 1)\), \(${B(m`12`)} \times 5 = 60\).`,
            m`So \(4(x + 2) + 3(x + 1) = 60\). Expand: \(4x + 8 + 3x + 3 = 60\).`,
            m`Collect like terms: \(7x + 11 = 60\), so \(7x = 49\) and \(x = 7\).`,
            m`Check: \(\tfrac93 + \tfrac84 = 3 + 2 = 5\). ✓`,
          ],
          answer: m`\(x = 7\)`,
        },
      ],
    },
    {
      id: "factorising",
      title: "6.2 Factorising algebraic expressions",
      questionNs: [6],
      table: {
        head: ["Key vocabulary / type", "Meaning / method"],
        rows: [
          ["Factorise", "Write an expression as a product, usually with brackets"],
          ["Factorise fully", "Take out every common factor and factorise anything left that can be"],
          ["Highest common factor (HCF)", "The largest factor shared by all the terms"],
          ["Grouping", "Factorising four terms in two pairs"],
          ["Quadratic", "An expression whose highest power is 2"],
          ["Difference of two squares (E)", m`One square subtracted from another, \(a^2 - b^2\)`],
          ["Roots", "The solutions of an equation"],
          ["Common factor (2 or 3 terms)", "Put the HCF outside the bracket"],
          ["Grouping, four terms (E)", "Factorise each pair, then take out the common bracket"],
          [m`\(x^2 + bx + c\)`, m`Find two numbers that multiply to \(c\) and add to \(b\)`],
          ["Difference of two squares (E)", m`\(a^2 - b^2 = (a - b)(a + b)\)`],
        ],
      },
      points: ["Expand your answer to check it.", m`To solve a quadratic equal to 0, factorise, then set each bracket equal to 0.`],
      examples: [
        {
          q: m`Factorise fully \(12x + 18\) and \(15a^2b - 10ab^2\).`,
          numbered: true,
          key: m`\(${B(m`\text{HCF}`)}\) goes outside the bracket; \(${O(m`\text{what is left}`)}\) goes inside.`,
          steps: [
            m`The HCF of 12 and 18 is \(${B(m`6`)}\). Divide each term: \(12x \div 6 = ${O(m`2x`)}\), \(18 \div 6 = ${O(m`3`)}\). So \(12x + 18 = ${B(m`6`)}(${O(m`2x + 3`)})\).`,
            m`For \(15a^2b - 10ab^2\): numbers HCF 5, and both terms contain \(a\) and \(b\), so the HCF is \(${B(m`5ab`)}\).`,
            m`Divide each term: \(15a^2b \div 5ab = ${O(m`3a`)}\), \(10ab^2 \div 5ab = ${O(m`2b`)}\). So \(${B(m`5ab`)}(${O(m`3a - 2b`)})\).`,
          ],
          answer: m`\(6(2x + 3)\) and \(5ab(3a - 2b)\)`,
        },
        {
          q: m`Factorise fully \(6x^3 - 9x^2 + 3xy\).`,
          numbered: true,
          key: m`\(${B(m`\text{HCF}`)}\), \(${O(m`\text{terms left inside}`)}\).`,
          steps: [
            m`HCF of 6, 9 and 3 is 3, and every term contains \(x\): HCF \(= ${B(m`3x`)}\).`,
            m`Divide each term by \(${B(m`3x`)}\): \(${O(m`2x^2`)}\), \(${O(m`-3x`)}\), \(${O(m`+y`)}\).`,
            m`Write \(${B(m`3x`)}(${O(m`2x^2 - 3x + y`)})\). Expand to check: \(6x^3 - 9x^2 + 3xy\). ✓`,
          ],
          answer: m`\(3x(2x^2 - 3x + y)\)`,
        },
        {
          q: m`(E) Factorise \(2xy - 6x - 5y + 15\).`,
          numbered: true,
          key: m`\(${B(m`\text{first pair's factor}`)}\), \(${O(m`\text{second pair's factor}`)}\), \(${G(m`\text{common bracket}`)}\).`,
          steps: [
            m`Split into two pairs: \((2xy - 6x) + (-5y + 15)\).`,
            m`Factorise each pair: \(${B(m`2x`)}${G(m`(y - 3)`)} ${O(m`- 5`)}${G(m`(y - 3)`)}\). Take \(-5\) out so the brackets match.`,
            m`Take out the common bracket: \(${G(m`(y - 3)`)}(${B(m`2x`)} ${O(m`- 5`)})\).`,
          ],
          answer: m`\((y - 3)(2x - 5)\)`,
        },
        {
          q: m`(E) Factorise \(x^2 + 7x + 12\) and \(x^2 - 2x - 15\).`,
          numbered: true,
          key: m`Two numbers that multiply to \(${B(m`c`)}\) and add to \(${O(m`b`)}\).`,
          steps: [
            m`For \(x^2 ${O(m`+ 7`)}x ${B(m`+ 12`)}\): \(3 \times 4 = ${B(m`12`)}\) and \(3 + 4 = ${O(m`7`)}\), so \((x + 3)(x + 4)\).`,
            m`For \(x^2 ${O(m`- 2`)}x ${B(m`- 15`)}\): \(-5 \times 3 = ${B(m`-15`)}\) and \(-5 + 3 = ${O(m`-2`)}\), so \((x - 5)(x + 3)\).`,
            m`Check by expanding: \((x - 5)(x + 3) = x^2 + 3x - 5x - 15 = x^2 - 2x - 15\). ✓`,
          ],
          answer: m`\((x + 3)(x + 4)\) and \((x - 5)(x + 3)\)`,
        },
        {
          q: m`(E) Factorise \(x^2 - 49\).`,
          numbered: true,
          key: m`\(${B(m`a`)}\) and \(${O(m`b`)}\) in \(a^2 - b^2 = (a - b)(a + b)\).`,
          steps: [
            m`Both terms are squares and they are subtracted: \(x^2 - 49 = ${B(m`x`)}^2 - ${O(m`7`)}^2\).`,
            m`Use \(a^2 - b^2 = (a - b)(a + b)\) with \(a = ${B(m`x`)}\), \(b = ${O(m`7`)}\): \((${B(m`x`)} - ${O(m`7`)})(${B(m`x`)} + ${O(m`7`)})\).`,
          ],
          answer: m`\((x - 7)(x + 7)\)`,
        },
      ],
    },
    {
      id: "changing-the-subject",
      title: "6.3 Changing the subject of a formula",
      questionNs: [7],
      table: {
        head: ["Key vocabulary", "Meaning"],
        rows: [
          ["Formula", "A rule connecting two or more variables"],
          ["Variable", "A letter whose value can change"],
          ["Subject", m`The variable alone on one side, such as \(A\) in \(A = lw\)`],
          ["Rearrange", "Rewrite a formula to make a different variable the subject"],
        ],
      },
      points: [
        "Treat the formula like an equation. Use inverse operations on both sides until the new subject is alone.",
        "Clear fractions and square roots first when needed.",
        "To undo a square, take the square root. For a length, use the positive root.",
        "If the new subject appears twice, collect those terms on one side and factorise.",
      ],
      examples: [
        {
          q: m`Make \(t\) the subject of \(v = u + at\).`,
          numbered: true,
          key: m`\(${B(m`\text{inverse operation, both sides}`)}\); \(${O(m`t`)}\) is the new subject.`,
          steps: [m`Subtract \(u\) from both sides: \(v ${B(m`- u`)} = a${O(m`t`)}\).`, m`Divide both sides by \(a\): \(${O(m`t`)} = \dfrac{v - u}{${B(m`a`)}}\).`],
          answer: m`\(t = \dfrac{v - u}{a}\)`,
        },
        {
          q: m`Make \(r\) the subject of \(A = \pi r^2\), where \(r > 0\).`,
          numbered: true,
          key: m`\(${B(m`\text{inverse operation}`)}\); \(${O(m`r`)}\) is the new subject.`,
          steps: [m`Divide both sides by \(\pi\): \(${O(m`r`)}^2 = \dfrac{A}{${B(m`\pi`)}}\).`, m`Undo the square with a square root. \(r\) is a length, so take the positive root: \(${O(m`r`)} = ${B(m`\sqrt{\dfrac{A}{\pi}}`)}\).`],
          answer: m`\(r = \sqrt{\dfrac{A}{\pi}}\)`,
        },
        {
          q: m`Make \(x\) the subject of \(y = \dfrac{x + 5}{3}\).`,
          numbered: true,
          key: m`\(${B(m`\text{inverse operation}`)}\); \(${O(m`x`)}\) is the new subject.`,
          steps: [m`Clear the fraction: multiply both sides by 3: \(${B(m`3`)}y = ${O(m`x`)} + 5\).`, m`Subtract 5 from both sides: \(${O(m`x`)} = 3y ${B(m`- 5`)}\).`],
          answer: m`\(x = 3y - 5\)`,
        },
        {
          q: m`(E) Make \(l\) the subject of \(T = 2\pi\sqrt{\dfrac{l}{g}}\).`,
          numbered: true,
          key: m`\(${B(m`\text{inverse operation}`)}\); \(${O(m`l`)}\) is the new subject.`,
          steps: [
            m`Divide both sides by \(2\pi\): \(\dfrac{T}{${B(m`2\pi`)}} = \sqrt{\dfrac{${O(m`l`)}}{g}}\).`,
            m`Square both sides to remove the root: \(\dfrac{T^2}{${B(m`4\pi^2`)}} = \dfrac{${O(m`l`)}}{g}\).`,
            m`Multiply both sides by \(g\): \(${O(m`l`)} = \dfrac{${B(m`g`)}T^2}{4\pi^2}\).`,
          ],
          answer: m`\(l = \dfrac{gT^2}{4\pi^2}\)`,
        },
        {
          q: m`(E) Make \(x\) the subject of \(y = \dfrac{x + 2}{x - 3}\).`,
          numbered: true,
          key: m`\(${O(m`x\text{ terms}`)}\) are collected, then \(x\) is \(${B(m`\text{factorised out}`)}\).`,
          steps: [
            m`Multiply both sides by \((x - 3)\): \(y(x - 3) = x + 2\).`,
            m`Expand: \(${O(m`xy`)} - 3y = ${O(m`x`)} + 2\).`,
            m`Collect the \(x\) terms on one side: \(${O(m`xy - x`)} = 3y + 2\).`,
            m`Factorise out \(x\): \(${B(m`x(y - 1)`)} = 3y + 2\).`,
            m`Divide by \((y - 1)\): \(x = \dfrac{3y + 2}{y - 1}\).`,
          ],
          answer: m`\(x = \dfrac{3y + 2}{y - 1}\)`,
        },
      ],
    },
    {
      id: "mixed-exam-practice",
      title: "Mixed exam-style practice",
      questionNs: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
      points: ["Total 26 marks. Suggested time: 30 minutes. Show all your working."],
    },
  ],

  questions: [
    {
      n: 1,
      instruction: "5.1 Revisiting fractions.",
      parts: [
        part("a", 1, m`Simplify \(\tfrac{45}{60}\).`, [m`HCF is 15: \(\tfrac{45 \div 15}{60 \div 15} = \tfrac34\)`], "3/4", "", undefined, 2),
        part("b", 1, m`Simplify \(\tfrac{72}{108}\).`, [m`HCF is 36: \(\tfrac{72 \div 36}{108 \div 36} = \tfrac23\)`], "2/3", "", undefined, 2),
        part("c", 1, m`Write \(5\tfrac38\) as an improper fraction.`, [m`\(\dfrac{5 \times 8 + 3}{8} = \dfrac{43}{8}\)`], "43/8", "", undefined, 2),
        part("d", 1, m`Write \(\tfrac{59}{11}\) as a mixed number.`, [m`\(59 \div 11 = 5\) remainder 4.`], "5 4/11", "", undefined, 2),
        part("e", 1, m`Find \(x\) if \(\tfrac35 = \tfrac{x}{45}\).`, [m`\(5 \times 9 = 45\), so \(x = 3 \times 9 = 27\).`], "x = 27", "", undefined, 2),
        part("f", 2, m`Write in ascending order: \(\tfrac34,\ \tfrac{7}{10},\ \tfrac45,\ \tfrac{13}{20}\).`, [m`With denominator 20: \(\tfrac{15}{20},\ \tfrac{14}{20},\ \tfrac{16}{20},\ \tfrac{13}{20}\).`], "13/20, 7/10, 3/4, 4/5", "", undefined, 3),
      ],
    },
    {
      n: 2,
      instruction: "5.2 Operations on fractions. Give answers in simplest form.",
      parts: [
        part("a", 1, m`\(\tfrac38 + \tfrac{5}{12}\)`, [m`\[\tfrac{9}{24} + \tfrac{10}{24} = \tfrac{19}{24}\]`], "19/24", "", undefined, 2),
        part("b", 2, m`\(4\tfrac15 - 2\tfrac23\)`, [m`\[\tfrac{21}{5} - \tfrac83 = \tfrac{63}{15} - \tfrac{40}{15} = \tfrac{23}{15}\]`], "1 8/15", "", undefined, 3),
        part("c", 2, m`\(2\tfrac25 \times 1\tfrac78\)`, [m`\[\tfrac{12}{5} \times \tfrac{15}{8} = \tfrac{3}{1} \times \tfrac{3}{2} = \tfrac92\]`], "4 1/2", "", undefined, 3),
        part("d", 2, m`\(\tfrac59 \div \tfrac{10}{27}\)`, [m`\[\tfrac59 \times \tfrac{27}{10} = \tfrac{1}{1} \times \tfrac{3}{2} = \tfrac32\]`], "1 1/2", "", undefined, 3),
        part("e", 2, m`\(\tfrac12 + \tfrac34 \times \tfrac29\)`, [m`Multiply first: \(\tfrac34 \times \tfrac29 = \tfrac16\).`, m`\[\tfrac12 + \tfrac16 = \tfrac36 + \tfrac16 = \tfrac23\]`], "2/3", "", undefined, 3),
        part(
          "f",
          3,
          m`Sokha has $240. She spends \(\tfrac38\) of it on books, then \(\tfrac15\) of the remainder on lunch. How much is left?`,
          [m`Books: \(240 \div 8 \times 3 = 90\), remainder \(150\).`, m`Lunch: \(150 \div 5 = 30\).`, m`Left: \(150 - 30 = 120\).`],
          "$120 (books $90, lunch $30)",
          "",
          undefined,
          4,
        ),
      ],
    },
    {
      n: 3,
      instruction: "5.3 Percentages.",
      parts: [
        part("a", 2, "Write 0.375 as a percentage and as a fraction in simplest form.", [m`\(0.375 \times 100 = 37.5\%\)`, m`\(\tfrac{375}{1000} = \tfrac38\)`], "37.5% and 3/8", "", undefined, 2),
        part("b", 1, "Find 18% of 650.", [m`\(0.18 \times 650 = 117\)`], "117", "", undefined, 2),
        part("c", 1, "Express 27 out of 60 as a percentage.", [m`\(\tfrac{27}{60} \times 100 = 45\)`], "45%", "", undefined, 2),
        part("d", 2, m`A phone is bought for $400 and sold for $340. Find the percentage loss.`, [m`Loss \(= 60\), so \(\tfrac{60}{400} \times 100 = 15\).`], "15%", "", undefined, 3),
        part("e", 1, "Increase 360 by 25%.", [m`\(360 \times 1.25 = 450\)`], "450", "", undefined, 2),
        part("f", 2, m`After a 15% increase, the rent is $460. Find the rent before the increase.`, [m`\(460 \div 1.15 = 400\)`], "$400", "", undefined, 3),
      ],
    },
    {
      n: 4,
      instruction: "5.4 Standard form.",
      parts: [
        part("a", 1, "Write 7 080 000 in standard form.", [m`\(7.08 \times 10^6\)`], "7.08 × 10^6", "", undefined, 1),
        part("b", 1, "Write 0.000 052 in standard form.", [m`\(5.2 \times 10^{-5}\)`], "5.2 × 10^-5", "", undefined, 1),
        part("c", 1, m`Write \(3.9 \times 10^{-3}\) as an ordinary number.`, [m`Move the point 3 places left: \(0.0039\).`], "0.0039", "", undefined, 1),
        part("d", 2, m`\((5 \times 10^4) \times (6 \times 10^5)\)`, [m`\[30 \times 10^9 = 3 \times 10^{10}\]`], "3 × 10^10", "", undefined, 2),
        part("e", 2, m`\((2.4 \times 10^{-3}) \div (8 \times 10^4)\)`, [m`\[0.3 \times 10^{-7} = 3 \times 10^{-8}\]`], "3 × 10^-8", "", undefined, 2),
        part("f", 2, m`\(6.2 \times 10^5 - 4 \times 10^4\)`, [m`\[6.2 \times 10^5 - 0.4 \times 10^5 = 5.8 \times 10^5\]`], "5.8 × 10^5", "", undefined, 2),
        part(
          "g",
          2,
          m`Light travels at \(3 \times 10^8\) m/s. How long does it take to travel \(1.5 \times 10^{11}\) m?`,
          [m`\[\text{time} = \frac{1.5 \times 10^{11}}{3 \times 10^8} = 0.5 \times 10^3 = 5 \times 10^2\]`],
          "5 × 10^2 seconds (500 s)",
          "",
          undefined,
          3,
        ),
      ],
    },
    {
      n: 5,
      instruction: "6.1 Solving equations. Solve each equation.",
      parts: [
        part("a", 1, m`\(4x + 9 = 33\)`, [m`\(4x = 24\)`], "x = 6", "", undefined, 2),
        part("b", 1, m`\(8 - 3x = 20\)`, [m`\(-3x = 12\)`], "x = -4", "", undefined, 2),
        part("c", 2, m`\(9x - 5 = 4x + 30\)`, [m`\(5x = 35\)`], "x = 7", "", undefined, 2),
        part("d", 2, m`\(5(x - 2) = 3(x + 4)\)`, [m`\(5x - 10 = 3x + 12\), so \(2x = 22\).`], "x = 11", "", undefined, 3),
        part("e", 2, m`\(\dfrac{3x - 1}{4} = 5\)`, [m`\(3x - 1 = 20\), so \(3x = 21\).`], "x = 7", "", undefined, 3),
        part("f", 2, m`\(\dfrac{x}{2} + \dfrac{x}{5} = 14\)`, [m`Multiply by 10: \(5x + 2x = 140\), so \(7x = 140\).`], "x = 20", "", undefined, 3),
        part(
          "g",
          3,
          m`A rectangle has length \((2x + 3)\) cm and width \((x - 1)\) cm. Its perimeter is 40 cm. Find \(x\) and the area.`,
          [m`\(2(2x + 3) + 2(x - 1) = 40\), so \(6x + 4 = 40\) and \(x = 6\).`, m`Length 15 cm, width 5 cm, area \(15 \times 5 = 75\).`],
          "x = 6; area = 75 cm²",
          "",
          undefined,
          4,
        ),
      ],
    },
    {
      n: 6,
      instruction: "6.2 Factorising. Factorise fully (a) to (i), then solve (j) and (k).",
      parts: [
        part("a", 1, m`\(14y - 21\)`, ["HCF is 7."], "7(2y − 3)", "", undefined, 1),
        part("b", 1, m`\(9x^2 + 6x\)`, ["HCF is 3x."], "3x(3x + 2)", "", undefined, 1),
        part("c", 2, m`\(8a^2b - 12ab + 4ab^2\)`, ["HCF is 4ab."], "4ab(2a − 3 + b)", "", undefined, 2),
        part("d", 2, m`(E) \(pq + 4p + 2q + 8\)`, [m`\(p(q + 4) + 2(q + 4)\)`], "(p + 2)(q + 4)", "", undefined, 2),
        part("e", 2, m`(E) \(3ac - 6ad + bc - 2bd\)`, [m`\(3a(c - 2d) + b(c - 2d)\)`], "(c − 2d)(3a + b)", "", undefined, 2),
        part("f", 2, m`(E) \(x^2 + 9x + 20\)`, ["4 and 5 multiply to 20 and add to 9."], "(x + 4)(x + 5)", "", undefined, 2),
        part("g", 2, m`(E) \(x^2 - 8x + 12\)`, [m`\(-2\) and \(-6\) multiply to 12 and add to \(-8\).`], "(x − 2)(x − 6)", "", undefined, 2),
        part("h", 2, m`(E) \(x^2 + 3x - 28\)`, [m`7 and \(-4\) multiply to \(-28\) and add to 3.`], "(x + 7)(x − 4)", "", undefined, 2),
        part("i", 2, m`(E) \(4x^2 - 25\)`, [m`\((2x)^2 - 5^2\) is a difference of two squares.`], "(2x − 5)(2x + 5)", "", undefined, 2),
        part("j", 2, m`(E) Solve \(x^2 + 2x - 24 = 0\).`, [m`\((x - 4)(x + 6) = 0\)`], "x = 4 or x = -6", "", undefined, 3),
        part("k", 2, m`(E) Solve \(x^2 = 7x\).`, [m`\(x^2 - 7x = 0\), so \(x(x - 7) = 0\). Do not divide by \(x\): you would lose \(x = 0\).`], "x = 0 or x = 7", "", undefined, 3),
      ],
    },
    {
      n: 7,
      instruction: "6.3 Changing the subject. Make the letter in brackets the subject.",
      parts: [
        part("a", 1, m`\(y = 4x - 7\quad [x]\)`, [m`\(y + 7 = 4x\)`], "x = (y + 7)/4", "", undefined, 2),
        part("b", 1, m`\(C = 2\pi r\quad [r]\)`, [m`Divide by \(2\pi\).`], "r = C/(2π)", "", undefined, 2),
        part("c", 2, m`\(P = 2(l + w)\quad [w]\)`, [m`\(\tfrac{P}{2} = l + w\)`], "w = P/2 − l", "", undefined, 2),
        part("d", 1, m`\(V = \pi r^2 h\quad [h]\)`, [m`Divide by \(\pi r^2\).`], "h = V/(πr²)", "", undefined, 2),
        part("e", 2, m`\(v^2 = u^2 + 2as\quad [s]\)`, [m`\(v^2 - u^2 = 2as\)`], "s = (v² − u²)/(2a)", "", undefined, 2),
        part("f", 2, m`(E) \(y = \sqrt{3x + 1}\quad [x]\)`, [m`Square: \(y^2 = 3x + 1\), so \(3x = y^2 - 1\).`], "x = (y² − 1)/3", "", undefined, 3),
        part("g", 2, m`(E) \(ax + b = cx + d\quad [x]\)`, [m`\(ax - cx = d - b\), so \(x(a - c) = d - b\).`], "x = (d − b)/(a − c)", "", undefined, 3),
        part("h", 3, m`(E) \(p = \dfrac{3q}{q + 2}\quad [q]\)`, [m`\(pq + 2p = 3q\), so \(2p = 3q - pq = q(3 - p)\).`], "q = 2p/(3 − p)", "", undefined, 3),
      ],
    },
    {
      n: 8,
      parts: [part("•", 3, m`Without a calculator, work out \(1\tfrac34 \div 2\tfrac58\).`, [m`\[\tfrac74 \div \tfrac{21}{8} = \tfrac74 \times \tfrac{8}{21} = \tfrac23\]`], "2/3", "", undefined, 3)],
    },
    {
      n: 9,
      parts: [part("•", 2, "A town of 24 000 people grows by 5% each year. Find the population after 2 years.", [m`\(24\,000 \times 1.05^2 = 26\,460\)`], "26 460", "", undefined, 3)],
    },
    {
      n: 10,
      parts: [part("•", 2, m`After a 30% discount, a jacket costs $42. Find the original price.`, [m`\(42 \div 0.7 = 60\)`], "$60", "", undefined, 3)],
    },
    {
      n: 11,
      parts: [
        part("•", 2, m`Work out \((4.5 \times 10^8) \div (9 \times 10^{-2})\). Give your answer in standard form.`, [m`\[0.5 \times 10^{10} = 5 \times 10^9\]`], "5 × 10^9", "", undefined, 3),
      ],
    },
    {
      n: 12,
      parts: [part("•", 3, m`Solve \(4(2x - 3) = 5x + 9\).`, [m`\(8x - 12 = 5x + 9\), so \(3x = 21\).`], "x = 7", "", undefined, 3)],
    },
    {
      n: 13,
      parts: [part("•", 2, m`Factorise fully \(18x^2y - 24xy^2\).`, ["HCF is 6xy."], "6xy(3x − 4y)", "", undefined, 2)],
    },
    {
      n: 14,
      parts: [part("•", 2, m`(E) Factorise \(2mx - my + 6x - 3y\).`, [m`\(m(2x - y) + 3(2x - y)\)`], "(2x − y)(m + 3)", "", undefined, 2)],
    },
    {
      n: 15,
      parts: [part("•", 3, m`(E) Factorise \(x^2 - x - 20\).`, [m`\(-5\) and 4 multiply to \(-20\) and add to \(-1\).`], "(x − 5)(x + 4)", "", undefined, 2)],
    },
    {
      n: 16,
      parts: [
        part("•", 3, m`Make \(a\) the subject of \(A = \dfrac{h(a + b)}{2}\).`, [m`\(2A = h(a + b)\), so \(\dfrac{2A}{h} = a + b\).`], "a = 2A/h − b", "", undefined, 3),
      ],
    },
    {
      n: 17,
      ctx: ["Robert is x years old. Hannah is 7 years younger than Robert. The sum of their ages is 61."],
      parts: [
        part("a", 2, m`Form an equation in terms of \(x\).`, [m`Hannah is \(x - 7\), so \(x + (x - 7) = 61\).`], "2x − 7 = 61", "", undefined, 2),
        part("b", 2, "Solve the equation and work out Robert's and Hannah's ages.", [m`\(2x = 68\), so \(x = 34\).`, m`Hannah: \(34 - 7 = 27\).`], "Robert 34, Hannah 27", "", undefined, 3),
      ],
    },
  ],
};

// ─── Answer checks (web Check button), keyed by question number + part letter ──
const num = (values: number[], extra: Partial<Extract<AnswerCheckSpec, { kind: "num" }>> = {}): AnswerCheckSpec => ({ kind: "num", values, ...extra });
const simp = (v: number) => num([v], { form: "simplest" });
const std = (v: number) => num([v], { form: "standard" });
const expr = (answer: string, vars: string[], factorised = false): AnswerCheckSpec => ({ kind: "expr", answer, vars, factorised });
const fac = (answer: string, vars: string[]) => expr(answer, vars, true);

const CHECKS: Record<string, AnswerCheckSpec> = {
  "1a": simp(3 / 4),
  "1b": simp(2 / 3),
  "1c": num([43 / 8], { form: "improper" }),
  "1d": num([59 / 11], { form: "mixed" }),
  "1e": num([27]),
  "1f": num([13 / 20, 7 / 10, 3 / 4, 4 / 5], { ordered: true, hint: "Type the four fractions in order, separated by commas." }),
  "2a": simp(19 / 24),
  "2b": simp(23 / 15),
  "2c": simp(9 / 2),
  "2d": simp(3 / 2),
  "2e": simp(2 / 3),
  "2f": num([120], { hint: "Type the amount left in dollars." }),
  "3a": num([37.5, 3 / 8], { form: "simplest", hint: "Type the percentage, then the fraction, separated by a comma." }),
  "3b": num([117]),
  "3c": num([45], { hint: "Type the percentage." }),
  "3d": num([15], { hint: "Type the percentage." }),
  "3e": num([450]),
  "3f": num([400], { hint: "Type the rent in dollars." }),
  "4a": std(7.08e6),
  "4b": std(5.2e-5),
  "4c": num([0.0039], { hint: "Type an ordinary number." }),
  "4d": std(3e10),
  "4e": std(3e-8),
  "4f": std(5.8e5),
  "4g": num([500], { hint: "Type the time in seconds (an ordinary number or standard form)." }),
  "5a": num([6]),
  "5b": num([-4]),
  "5c": num([7]),
  "5d": num([11]),
  "5e": num([7]),
  "5f": num([20]),
  "5g": num([6, 75], { ordered: true, hint: "Type x, then the area in cm², separated by a comma." }),
  "6a": fac("7(2y-3)", ["y"]),
  "6b": fac("3x(3x+2)", ["x"]),
  "6c": fac("4ab(2a-3+b)", ["a", "b"]),
  "6d": fac("(p+2)(q+4)", ["p", "q"]),
  "6e": fac("(c-2d)(3a+b)", ["a", "b", "c", "d"]),
  "6f": fac("(x+4)(x+5)", ["x"]),
  "6g": fac("(x-2)(x-6)", ["x"]),
  "6h": fac("(x+7)(x-4)", ["x"]),
  "6i": fac("(2x-5)(2x+5)", ["x"]),
  "6j": num([4, -6], { hint: "Type both solutions, separated by a comma." }),
  "6k": num([0, 7], { hint: "Type both solutions, separated by a comma." }),
  "7a": expr("(y+7)/4", ["y"]),
  "7b": expr("C/(2pi)", ["C"]),
  "7c": expr("P/2-l", ["P", "l"]),
  "7d": expr("V/(pi r^2)", ["V", "r"]),
  "7e": expr("(v^2-u^2)/(2a)", ["v", "u", "a"]),
  "7f": expr("(y^2-1)/3", ["y"]),
  "7g": expr("(d-b)/(a-c)", ["a", "b", "c", "d"]),
  "7h": expr("2p/(3-p)", ["p"]),
  "8": simp(2 / 3),
  "9": num([26460]),
  "10": num([60], { hint: "Type the price in dollars." }),
  "11": std(5e9),
  "12": num([7]),
  "13": fac("6xy(3x-4y)", ["x", "y"]),
  "14": fac("(2x-y)(m+3)", ["m", "x", "y"]),
  "15": fac("(x-5)(x+4)", ["x"]),
  "16": expr("2A/h-b", ["A", "h", "b"]),
  "17a": { kind: "eq", answer: "2x-7=61", vars: ["x"] },
  "17b": num([34, 27], { ordered: true, hint: "Type Robert's age, then Hannah's, separated by a comma." }),
};

for (const q of paper.questions)
  for (const p of q.parts) {
    const c = CHECKS[`${q.n}${p.l === "•" ? "" : p.l}`];
    if (c) p.check = c;
  }

export default paper;
