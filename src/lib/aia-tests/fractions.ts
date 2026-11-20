import type { AiReviewPaper } from "@/lib/ai-review-papers/types";

const m = String.raw;

// AIA Mathematics: Fractions, Explain & Practice sheet (no calculator).
// Foundations first (factors, primes, HCF, LCM, simplifying), then the four operations with fractions.

const paper: AiReviewPaper = {
  slug: "fractions-explain-practice",
  session: 1,
  topic: "Fractions",
  title: "Fractions",
  subtitle: "Explain & Practice Sheet",
  minutes: 90,
  lessonAnchor: "",
  frame: {
    heroCourse: "AIA Mathematics",
    sheetCourse: "AIA Mathematics",
    sheetLevel: "Fractions (no calculator)",
    note: "No calculator. Read the explanation, try each question, then tap Show Answer to check the worked solution.",
    instructions: [
      "Read the explanation and worked examples first.",
      "Answer all questions. Calculators are not allowed.",
      "Show your working: marks are given for correct method.",
      "Give every fraction answer in its simplest form. Write improper fractions as mixed numbers unless told otherwise.",
    ],
    sectionNotes: {
      A: "Skills practice. Write each answer in the space provided.",
      B: "Word problems. Write the calculation you use, then the answer with units.",
    },
    backHref: "/courses/aia-g6-math",
    backLabel: "← Back to course",
  },

  // ─── Explanation ────────────────────────────────────────────────────────────
  explain: [
    {
      id: "factors-multiples",
      title: "Factors and multiples",
      points: [
        "A factor of a number divides it exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12.",
        "A multiple of a number is in its times table. The multiples of 4 are 4, 8, 12, 16, 20, and so on, without end.",
        "To list all factors, test whole numbers in order and write them as pairs that multiply to the number. Stop when the pairs meet.",
        "Divisibility tests save time. A number is divisible by the numbers in the table when it passes the test.",
      ],
      table: {
        head: ["Divisible by", "Test", "Example"],
        rows: [
          ["2", "Last digit is 0, 2, 4, 6 or 8", "358"],
          ["3", "Digit sum is divisible by 3", "441 (4 + 4 + 1 = 9)"],
          ["4", "Last two digits are divisible by 4", "1 324 (24 ÷ 4 = 6)"],
          ["5", "Last digit is 0 or 5", "2 705"],
          ["6", "Divisible by both 2 and 3", "534"],
          ["9", "Digit sum is divisible by 9", "4 572 (4 + 5 + 7 + 2 = 18)"],
          ["10", "Last digit is 0", "630"],
        ],
      },
      examples: [
        {
          q: "List all the factors of 36.",
          steps: [
            m`Factor pairs: \(1 \times 36\), \(2 \times 18\), \(3 \times 12\), \(4 \times 9\), \(6 \times 6\).`,
            "The pairs have met at 6 × 6, so stop. Write the numbers in order.",
          ],
          answer: "1, 2, 3, 4, 6, 9, 12, 18, 36",
        },
        {
          q: "Is 4 572 divisible by 9?",
          steps: [m`Digit sum: \(4 + 5 + 7 + 2 = 18\), and 18 is divisible by 9.`, m`Check: \(4\,572 \div 9 = 508\).`],
          answer: "Yes",
        },
      ],
    },
    {
      id: "primes",
      title: "Prime numbers and prime factors",
      points: [
        "A prime number has exactly two factors: 1 and itself. The primes up to 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29.",
        "1 is not prime (it has only one factor). 2 is the only even prime. A number with more than two factors is composite.",
        "Every number greater than 1 is a product of primes in exactly one way. Find it by dividing by the smallest prime that fits, again and again, until you reach 1.",
        "Write repeated primes with an index: 2 × 2 × 3 = 2² × 3.",
      ],
      examples: [
        {
          q: "Write 60 as a product of its prime factors.",
          steps: [
            m`\(60 \div 2 = 30\), \(30 \div 2 = 15\), \(15 \div 3 = 5\), \(5 \div 5 = 1\).`,
            m`The divisors used were 2, 2, 3, 5, so \(60 = 2 \times 2 \times 3 \times 5\).`,
          ],
          answer: m`\(2^2 \times 3 \times 5\)`,
        },
        {
          q: "Write 252 as a product of its prime factors.",
          steps: [
            m`\(252 \div 2 = 126\), \(126 \div 2 = 63\), \(63 \div 3 = 21\), \(21 \div 3 = 7\), \(7 \div 7 = 1\).`,
            m`Check: \(4 \times 9 \times 7 = 252\).`,
          ],
          answer: m`\(2^2 \times 3^2 \times 7\)`,
        },
      ],
    },
    {
      id: "hcf",
      title: "Highest common factor (HCF)",
      points: [
        "The HCF of two numbers is the largest number that divides both exactly.",
        "Method 1, listing: write the factors of each number, circle the common ones, and take the largest.",
        "Method 2, prime factors: write each number as a product of primes. For each prime that appears in both, take the lower index. Multiply these together.",
        "Use the HCF to simplify a fraction in one step, and to solve cutting or grouping problems where pieces must be the largest equal size.",
      ],
      examples: [
        {
          q: "Find the HCF of 24 and 36 by listing.",
          steps: [
            "Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.",
            "Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36.",
            "Common factors: 1, 2, 3, 4, 6, 12. The largest is 12.",
          ],
          answer: "12",
        },
        {
          q: "Find the HCF of 168 and 252 using prime factors.",
          steps: [
            m`\(168 = 2^3 \times 3 \times 7\) and \(252 = 2^2 \times 3^2 \times 7\).`,
            m`Lower index of each common prime: \(2^2\), \(3^1\), \(7^1\).`,
            m`\(2^2 \times 3 \times 7 = 4 \times 3 \times 7 = 84\)`,
          ],
          answer: "84",
        },
      ],
    },
    {
      id: "lcm",
      title: "Lowest common multiple (LCM)",
      points: [
        "The LCM of two numbers is the smallest number that is a multiple of both.",
        "Method 1, listing: write multiples of the larger number until you reach one that the smaller number divides into.",
        "Method 2, prime factors: for each prime that appears in either number, take the higher index. Multiply these together.",
        m`Check: \(\text{HCF} \times \text{LCM} = \) the product of the two numbers.`,
        "Use the LCM to get a common denominator for adding, subtracting and comparing fractions, and for repeating-event problems (when will two things happen together again?).",
      ],
      examples: [
        {
          q: "Find the LCM of 6 and 8 by listing.",
          steps: ["Multiples of 8: 8, 16, 24.", "24 is the first one that 6 divides into (6 × 4 = 24)."],
          answer: "24",
        },
        {
          q: "Find the LCM of 168 and 252 using prime factors.",
          steps: [
            m`\(168 = 2^3 \times 3 \times 7\) and \(252 = 2^2 \times 3^2 \times 7\).`,
            m`Higher index of each prime: \(2^3\), \(3^2\), \(7^1\).`,
            m`\(8 \times 9 \times 7 = 504\)`,
            m`Check: \(84 \times 504 = 42\,336 = 168 \times 252\).`,
          ],
          answer: "504",
        },
      ],
    },
    {
      id: "what-is-a-fraction",
      title: "What a fraction is",
      points: [
        m`A fraction \(\dfrac{a}{b}\) means \(a\) equal parts out of \(b\) equal parts in the whole. The top number is the numerator and the bottom number is the denominator.`,
        "The denominator says how many equal parts the whole is cut into. The numerator says how many of those parts you have.",
        m`A fraction is also a division: \(\dfrac{a}{b} = a \div b\).`,
        "To find a fraction of a quantity, divide by the denominator, then multiply by the numerator. 'Of' means multiply.",
        "To write one quantity as a fraction of another, put it over the total, in the same units, and simplify.",
      ],
      table: {
        head: ["Type", "Rule", "Example"],
        rows: [
          ["Proper fraction", "Numerator is smaller than the denominator", m`\(\dfrac{3}{5}\)`],
          ["Improper fraction", "Numerator is equal to or larger than the denominator", m`\(\dfrac{7}{4}\)`],
          ["Mixed number", "A whole number and a proper fraction", m`\(1\tfrac{3}{4}\)`],
        ],
      },
      examples: [
        {
          q: m`Find \(\dfrac{5}{6}\) of 48.`,
          steps: [m`Divide by the denominator: \(48 \div 6 = 8\).`, m`Multiply by the numerator: \(8 \times 5 = 40\).`],
          answer: "40",
        },
        {
          q: "What fraction of 40 is 15?",
          steps: [m`\(\dfrac{15}{40}\). The HCF of 15 and 40 is 5, so divide both by 5.`],
          answer: m`\(\dfrac{3}{8}\)`,
        },
      ],
    },
    {
      id: "equivalent-simplify",
      title: "Equivalent fractions and simplifying",
      points: [
        "Equivalent fractions have the same value. Multiply or divide the numerator and the denominator by the same number.",
        "Always do the same thing to the top and the bottom. Adding or subtracting the same number to both changes the value.",
        "Simplifying (cancelling) means dividing the numerator and the denominator by a common factor.",
        "To simplify in one step, divide both by their HCF. A fraction is in its simplest form when the HCF of the numerator and the denominator is 1.",
      ],
      examples: [
        {
          q: m`Simplify \(\dfrac{84}{126}\) fully using the HCF.`,
          steps: [
            m`\(84 = 2^2 \times 3 \times 7\) and \(126 = 2 \times 3^2 \times 7\).`,
            m`HCF \(= 2 \times 3 \times 7 = 42\).`,
            m`\(84 \div 42 = 2\) and \(126 \div 42 = 3\).`,
          ],
          answer: m`\(\dfrac{2}{3}\)`,
        },
        {
          q: m`Simplify \(\dfrac{36}{60}\) in steps.`,
          steps: [
            m`Divide by 2: \(\dfrac{18}{30}\). Divide by 3: \(\dfrac{6}{10}\). Divide by 2: \(\dfrac{3}{5}\).`,
            m`Check with the HCF: HCF of 36 and 60 is 12, and \(36 \div 12 = 3\), \(60 \div 12 = 5\).`,
          ],
          answer: m`\(\dfrac{3}{5}\)`,
        },
        {
          q: m`Find the missing number: \(\dfrac{4}{7} = \dfrac{\square}{56}\).`,
          steps: [m`\(7 \times 8 = 56\), so multiply the numerator by 8 too: \(4 \times 8 = 32\).`],
          answer: "32",
        },
      ],
    },
    {
      id: "mixed-improper",
      title: "Mixed numbers and improper fractions",
      points: [
        "Improper fraction to mixed number: divide the numerator by the denominator. The quotient is the whole number and the remainder is the new numerator.",
        "Mixed number to improper fraction: multiply the whole number by the denominator, add the numerator, and keep the denominator.",
        "Always change mixed numbers to improper fractions before multiplying or dividing.",
      ],
      examples: [
        {
          q: m`Write \(\dfrac{29}{6}\) as a mixed number.`,
          steps: [m`\(29 \div 6 = 4\) remainder 5, because \(6 \times 4 = 24\) and \(29 - 24 = 5\).`],
          answer: m`\(4\tfrac{5}{6}\)`,
        },
        {
          q: m`Write \(5\tfrac{3}{8}\) as an improper fraction.`,
          steps: [m`\(5 \times 8 + 3 = 43\), keep the denominator 8.`],
          answer: m`\(\dfrac{43}{8}\)`,
        },
      ],
    },
    {
      id: "compare-order",
      title: "Comparing and ordering fractions",
      points: [
        "Fractions with the same denominator compare by numerator: the larger numerator is the larger fraction.",
        "For different denominators, find the LCM of the denominators (the lowest common denominator). Write every fraction with that denominator, then compare numerators.",
        "To order a mix of fractions and decimals, change them all to decimals or all to fractions first.",
      ],
      examples: [
        {
          q: m`Which is larger, \(\dfrac{5}{6}\) or \(\dfrac{7}{9}\)?`,
          steps: [
            "LCM of 6 and 9 is 18.",
            m`\(\dfrac{5}{6} = \dfrac{15}{18}\) and \(\dfrac{7}{9} = \dfrac{14}{18}\).`,
            "15 is greater than 14.",
          ],
          answer: m`\(\dfrac{5}{6}\) is larger`,
        },
        {
          q: m`Write in order, smallest first: \(\dfrac{3}{4},\ \dfrac{2}{3},\ \dfrac{5}{6}\).`,
          steps: [
            "LCM of 4, 3 and 6 is 12.",
            m`\(\dfrac{9}{12},\ \dfrac{8}{12},\ \dfrac{10}{12}\)`,
          ],
          answer: m`\(\dfrac{2}{3},\ \dfrac{3}{4},\ \dfrac{5}{6}\)`,
        },
      ],
    },
    {
      id: "add-subtract",
      title: "Adding and subtracting fractions",
      points: [
        m`Same denominator: add or subtract the numerators and keep the denominator. \(\dfrac{3}{7} + \dfrac{2}{7} = \dfrac{5}{7}\).`,
        "Different denominators: change both fractions to the LCM of the denominators first, then add or subtract the numerators.",
        "Never add the denominators. The denominator names the size of the parts, and it stays the same.",
        "Mixed numbers: add or subtract the whole numbers and the fractions separately. If the fraction parts need more than one whole, carry it. When subtracting, borrow 1 whole (written as a fraction) if the top fraction is too small.",
        "Simplify the answer and change an improper fraction to a mixed number.",
      ],
      examples: [
        {
          q: m`Calculate \(\dfrac{5}{12} + \dfrac{7}{18}\).`,
          steps: [
            "LCM of 12 and 18 is 36.",
            m`\(\dfrac{5}{12} = \dfrac{15}{36}\) and \(\dfrac{7}{18} = \dfrac{14}{36}\).`,
            m`\(\dfrac{15}{36} + \dfrac{14}{36} = \dfrac{29}{36}\)`,
          ],
          answer: m`\(\dfrac{29}{36}\)`,
        },
        {
          q: m`Calculate \(3\tfrac{2}{5} - 1\tfrac{7}{10}\).`,
          steps: [
            m`Common denominator 10: \(3\tfrac{4}{10} - 1\tfrac{7}{10}\).`,
            m`\(\tfrac{4}{10}\) is smaller than \(\tfrac{7}{10}\), so borrow 1: \(2\tfrac{14}{10} - 1\tfrac{7}{10}\).`,
            m`Whole numbers: \(2 - 1 = 1\). Fractions: \(\tfrac{14}{10} - \tfrac{7}{10} = \tfrac{7}{10}\).`,
            m`Check: \(\tfrac{17}{5} - \tfrac{17}{10} = \tfrac{34}{10} - \tfrac{17}{10} = \tfrac{17}{10} = 1\tfrac{7}{10}\).`,
          ],
          answer: m`\(1\tfrac{7}{10}\)`,
        },
        {
          q: m`A common error: \(\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{2}{5}\). What is the correct answer?`,
          steps: [m`LCM is 6: \(\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}\). The wrong answer added the denominators.`],
          answer: m`\(\dfrac{5}{6}\)`,
        },
      ],
    },
    {
      id: "multiply",
      title: "Multiplying fractions",
      points: [
        "Multiply the numerators together and multiply the denominators together.",
        "Cancel before you multiply: divide any numerator and any denominator by a common factor. This keeps the numbers small and the answer already simplified.",
        "Change mixed numbers to improper fractions first. Write a whole number over 1.",
      ],
      examples: [
        {
          q: m`Calculate \(\dfrac{8}{15} \times \dfrac{5}{12}\).`,
          steps: [
            m`Cancel 8 and 12 by 4: \(\dfrac{2}{15} \times \dfrac{5}{3}\).`,
            m`Cancel 5 and 15 by 5: \(\dfrac{2}{3} \times \dfrac{1}{3} = \dfrac{2}{9}\).`,
            m`Check: \(\dfrac{40}{180} = \dfrac{2}{9}\).`,
          ],
          answer: m`\(\dfrac{2}{9}\)`,
        },
        {
          q: m`Calculate \(1\tfrac{1}{2} \times 2\tfrac{2}{3}\).`,
          steps: [m`\(\dfrac{3}{2} \times \dfrac{8}{3}\). Cancel the 3s and divide 8 and 2 by 2: \(\dfrac{1}{1} \times \dfrac{4}{1}\).`],
          answer: "4",
        },
      ],
    },
    {
      id: "divide",
      title: "Dividing fractions",
      points: [
        "Keep the first fraction, change ÷ to ×, and flip the second fraction (use its reciprocal). Then multiply as usual.",
        m`The reciprocal of \(\dfrac{a}{b}\) is \(\dfrac{b}{a}\). The reciprocal of a whole number \(n\) is \(\dfrac{1}{n}\).`,
        m`'How many \(\dfrac{1}{4}\)s are in 3?' is the division \(3 \div \dfrac{1}{4} = 12\).`,
        "Change mixed numbers to improper fractions first.",
      ],
      examples: [
        {
          q: m`Calculate \(\dfrac{5}{8} \div \dfrac{15}{16}\).`,
          steps: [m`\(\dfrac{5}{8} \times \dfrac{16}{15}\). Cancel 5 and 15 by 5, and 16 and 8 by 8: \(\dfrac{1}{1} \times \dfrac{2}{3}\).`],
          answer: m`\(\dfrac{2}{3}\)`,
        },
        {
          q: m`Calculate \(\dfrac{3}{5} \div 6\).`,
          steps: [m`\(\dfrac{3}{5} \times \dfrac{1}{6}\). Cancel 3 and 6 by 3: \(\dfrac{1}{5} \times \dfrac{1}{2}\).`],
          answer: m`\(\dfrac{1}{10}\)`,
        },
        {
          q: m`Calculate \(2\tfrac{1}{4} \div \dfrac{3}{8}\).`,
          steps: [m`\(\dfrac{9}{4} \times \dfrac{8}{3}\). Cancel 9 and 3 by 3, and 8 and 4 by 4: \(\dfrac{3}{1} \times \dfrac{2}{1} = 6\).`],
          answer: "6",
        },
      ],
    },
    {
      id: "fdp",
      title: "Fractions, decimals and percentages",
      points: [
        m`Fraction to decimal: divide the numerator by the denominator. \(\dfrac{3}{8} = 3 \div 8 = 0.375\).`,
        m`Decimal to fraction: write it over 10, 100 or 1000 by place value, then simplify. \(0.45 = \dfrac{45}{100} = \dfrac{9}{20}\).`,
        m`Fraction to percentage: change to a decimal and multiply by 100, or write it with denominator 100. \(\dfrac{7}{20} = \dfrac{35}{100} = 35\%\).`,
        "Learn these common values.",
      ],
      table: {
        head: ["Fraction", "Decimal", "Percentage"],
        rows: [
          [m`\(\dfrac{1}{2}\)`, "0.5", "50%"],
          [m`\(\dfrac{1}{4}\)`, "0.25", "25%"],
          [m`\(\dfrac{3}{4}\)`, "0.75", "75%"],
          [m`\(\dfrac{1}{5}\)`, "0.2", "20%"],
          [m`\(\dfrac{1}{8}\)`, "0.125", "12.5%"],
          [m`\(\dfrac{1}{10}\)`, "0.1", "10%"],
        ],
      },
      examples: [
        {
          q: m`Write \(\dfrac{7}{8}\) as a decimal and as a percentage.`,
          steps: [m`\(\dfrac{1}{8} = 0.125\), so \(\dfrac{7}{8} = 7 \times 0.125 = 0.875\).`, m`\(0.875 \times 100 = 87.5\)`],
          answer: "0.875 and 87.5%",
        },
      ],
    },
    {
      id: "problem-solving",
      title: "Solving fraction word problems",
      points: [
        "Draw a bar and split it into equal parts to show the whole. This makes the problem easier to see.",
        "The whole is 1, or all the parts. The fraction left over is 1 minus the fractions used, for example 1 − 1/3 − 2/5.",
        "Finding the whole from a part: if a fraction of the whole is known, find one part first, then multiply to get the whole.",
        "Check that your answer is sensible. A part must be smaller than the whole.",
      ],
      examples: [
        {
          q: m`\(\dfrac{3}{7}\) of a number is 27. Find the number.`,
          steps: [m`3 parts are 27, so 1 part is \(27 \div 3 = 9\).`, m`The whole is 7 parts: \(9 \times 7 = 63\).`, m`Check: \(\dfrac{3}{7}\) of 63 is \(63 \div 7 \times 3 = 27\).`],
          answer: "63",
        },
        {
          q: m`Mira reads \(\dfrac{1}{4}\) of a book on Monday and \(\dfrac{1}{3}\) on Tuesday. What fraction is still unread?`,
          steps: [
            m`Read: \(\dfrac{1}{4} + \dfrac{1}{3} = \dfrac{3}{12} + \dfrac{4}{12} = \dfrac{7}{12}\).`,
            m`Unread: \(1 - \dfrac{7}{12} = \dfrac{12}{12} - \dfrac{7}{12} = \dfrac{5}{12}\).`,
          ],
          answer: m`\(\dfrac{5}{12}\)`,
        },
      ],
    },
  ],

  // ─── Practice ───────────────────────────────────────────────────────────────
  questions: [
    // ─── Section A ───────────────────────────────────────────────────────────
    {
      n: 1,
      section: "A",
      parts: [
        {
          l: "a", marks: 2, q: "List all the factors of 48.", lines: 2, restate: "Factors of 48",
          steps: [m`Factor pairs: \(1 \times 48\), \(2 \times 24\), \(3 \times 16\), \(4 \times 12\), \(6 \times 8\).`],
          final: "1, 2, 3, 4, 6, 8, 12, 16, 24, 48",
          note: "Marks: (M1) pairs or at least 8 correct factors, (A1) all ten with none extra.",
        },
        {
          l: "b", marks: 1, q: "Write down the first four multiples of 9.", lines: 1, restate: "Multiples of 9",
          steps: [m`\(9 \times 1,\ 9 \times 2,\ 9 \times 3,\ 9 \times 4\)`], final: "9, 18, 27, 36",
        },
        {
          l: "c", marks: 2, q: "Write down all the prime numbers between 20 and 40.", lines: 1, restate: "Primes from 21 to 39",
          steps: ["21 = 3 × 7, 25 = 5 × 5, 27 = 3 × 9, 33 = 3 × 11, 35 = 5 × 7 and 39 = 3 × 13 are not prime. Even numbers are not prime."],
          final: "23, 29, 31, 37",
        },
        {
          l: "d", marks: 3, q: "Without dividing, state whether 3 276 is divisible by 3, by 4 and by 5. Give a reason for each.", lines: 3, restate: "Divisibility",
          steps: [
            m`By 3: yes, the digit sum \(3 + 2 + 7 + 6 = 18\) is divisible by 3.`,
            m`By 4: yes, the last two digits 76 are divisible by 4 (\(76 = 4 \times 19\)).`,
            "By 5: no, the last digit is 6, not 0 or 5.",
          ],
          final: "3 yes, 4 yes, 5 no",
        },
      ],
    },
    {
      n: 2,
      section: "A",
      instruction: "Use prime factors. Write repeated primes with indices.",
      parts: [
        {
          l: "a", marks: 2, q: "Write 84 as a product of its prime factors.", lines: 2, restate: "Prime factors of 84",
          steps: [m`\(84 \div 2 = 42\), \(42 \div 2 = 21\), \(21 \div 3 = 7\), \(7 \div 7 = 1\).`],
          final: "2² × 3 × 7",
          note: "Marks: (M1) a correct factor tree or division, (A1) 2² × 3 × 7.",
        },
        {
          l: "b", marks: 2, q: "Write 180 as a product of its prime factors.", lines: 2, restate: "Prime factors of 180",
          steps: [m`\(180 \div 2 = 90\), \(90 \div 2 = 45\), \(45 \div 3 = 15\), \(15 \div 3 = 5\), \(5 \div 5 = 1\).`],
          final: "2² × 3² × 5",
        },
        {
          l: "c", marks: 2, q: "Show that 225 is a square number by writing it as a product of prime factors.", lines: 2, restate: "225 is a square",
          steps: [m`\(225 = 3 \times 75 = 3 \times 3 \times 25 = 3^2 \times 5^2\)`, m`\(3^2 \times 5^2 = (3 \times 5)^2 = 15^2\), so every prime has an even index.`],
          final: "225 = 3² × 5² = 15²",
        },
      ],
    },
    {
      n: 3,
      section: "A",
      parts: [
        {
          l: "a", marks: 2, q: "Find the HCF of 18 and 30 by listing factors.", lines: 2, restate: "HCF of 18 and 30",
          steps: ["Factors of 18: 1, 2, 3, 6, 9, 18.", "Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30.", "Common factors: 1, 2, 3, 6."],
          final: "6",
        },
        {
          l: "b", marks: 2, q: "Find the LCM of 12 and 18 by listing multiples.", lines: 2, restate: "LCM of 12 and 18",
          steps: ["Multiples of 18: 18, 36.", "Multiples of 12: 12, 24, 36. The first match is 36."],
          final: "36",
        },
        {
          l: "c", marks: 4, q: "Use your prime factors from question 2 to find the HCF and the LCM of 84 and 180.", lines: 4, restate: "HCF and LCM of 84 and 180",
          steps: [
            m`\(84 = 2^2 \times 3 \times 7\) and \(180 = 2^2 \times 3^2 \times 5\).`,
            m`HCF: lower index of each common prime: \(2^2 \times 3 = 12\).`,
            m`LCM: higher index of every prime: \(2^2 \times 3^2 \times 5 \times 7 = 4 \times 9 \times 5 \times 7 = 1\,260\).`,
          ],
          final: "HCF = 12, LCM = 1 260",
          note: "Marks: (M1) uses lower indices, (A1) HCF 12, (M1) uses higher indices, (A1) LCM 1 260.",
        },
        {
          l: "d", marks: 1, q: "Check your answers to (c) by showing that HCF × LCM = 84 × 180.", lines: 1, restate: "Check",
          steps: [m`\(12 \times 1\,260 = 15\,120\) and \(84 \times 180 = 15\,120\).`],
          final: "Both are 15 120",
        },
      ],
    },
    {
      n: 4,
      section: "A",
      instruction: "Simplify to the simplest form. Use the HCF where it helps.",
      parts: [
        {
          l: "a", marks: 1, q: m`Simplify \(\dfrac{18}{24}\).`, lines: 1, restate: "18/24",
          steps: [m`HCF is 6: \(18 \div 6 = 3\) and \(24 \div 6 = 4\).`], final: "3/4",
        },
        {
          l: "b", marks: 2, q: m`Simplify \(\dfrac{35}{84}\).`, lines: 2, restate: "35/84",
          steps: [m`\(35 = 5 \times 7\) and \(84 = 2^2 \times 3 \times 7\), so the HCF is 7.`, m`\(35 \div 7 = 5\) and \(84 \div 7 = 12\).`], final: "5/12",
        },
        {
          l: "c", marks: 2, q: m`Simplify \(\dfrac{72}{180}\).`, lines: 2, restate: "72/180",
          steps: [m`\(72 = 2^3 \times 3^2\) and \(180 = 2^2 \times 3^2 \times 5\), so the HCF is \(2^2 \times 3^2 = 36\).`, m`\(72 \div 36 = 2\) and \(180 \div 36 = 5\).`], final: "2/5",
        },
        {
          l: "d", marks: 1, q: m`Find the missing number: \(\dfrac{3}{8} = \dfrac{\square}{40}\)`, lines: 1, restate: "Equivalent fraction",
          steps: [m`\(8 \times 5 = 40\), so \(3 \times 5 = 15\).`], final: "15",
        },
        {
          l: "e", marks: 1, q: m`Find the missing number: \(\dfrac{5}{9} = \dfrac{35}{\square}\)`, lines: 1, restate: "Equivalent fraction",
          steps: [m`\(5 \times 7 = 35\), so \(9 \times 7 = 63\).`], final: "63",
        },
        {
          l: "f", marks: 1, q: m`One of these fractions is not equal to \(\dfrac{2}{3}\). Which one? \(\dfrac{8}{12},\ \dfrac{10}{15},\ \dfrac{14}{20},\ \dfrac{20}{30}\)`, lines: 1, restate: "Odd one out",
          steps: [m`\(\dfrac{14}{20}\) simplifies to \(\dfrac{7}{10}\). The other three simplify to \(\dfrac{2}{3}\).`], final: "14/20",
        },
      ],
    },
    {
      n: 5,
      section: "A",
      parts: [
        { l: "a", marks: 1, q: m`Write \(\dfrac{23}{5}\) as a mixed number.`, lines: 1, restate: "Mixed number", steps: [m`\(23 \div 5 = 4\) remainder 3.`], final: "4 3/5" },
        { l: "b", marks: 1, q: m`Write \(3\tfrac{4}{7}\) as an improper fraction.`, lines: 1, restate: "Improper fraction", steps: [m`\(3 \times 7 + 4 = 25\)`], final: "25/7" },
        {
          l: "c", marks: 2, q: m`Write \(\dfrac{50}{8}\) as a mixed number in its simplest form.`, lines: 2, restate: "Simplest mixed number",
          steps: [m`\(50 \div 8 = 6\) remainder 2, so \(6\tfrac{2}{8}\).`, m`Simplify the fraction part: \(\dfrac{2}{8} = \dfrac{1}{4}\).`], final: "6 1/4",
          note: "Equivalent: simplify first, 50/8 = 25/4 = 6 1/4.",
        },
      ],
    },
    {
      n: 6,
      section: "A",
      instruction: "Use the LCM of the denominators.",
      parts: [
        {
          l: "a", marks: 2, q: m`Which is larger, \(\dfrac{5}{8}\) or \(\dfrac{7}{12}\)? Show your working.`, lines: 2, restate: "Compare",
          steps: ["LCM of 8 and 12 is 24.", m`\(\dfrac{5}{8} = \dfrac{15}{24}\) and \(\dfrac{7}{12} = \dfrac{14}{24}\).`], final: "5/8 is larger",
        },
        {
          l: "b", marks: 3, q: m`Write in order, smallest first: \(\dfrac{2}{3},\ \dfrac{3}{4},\ \dfrac{5}{8},\ \dfrac{7}{12}\)`, lines: 3, restate: "Order",
          steps: ["LCM of 3, 4, 8 and 12 is 24.", m`\(\dfrac{16}{24},\ \dfrac{18}{24},\ \dfrac{15}{24},\ \dfrac{14}{24}\)`, m`Smallest first: \(\dfrac{14}{24},\ \dfrac{15}{24},\ \dfrac{16}{24},\ \dfrac{18}{24}\).`],
          final: "7/12, 5/8, 2/3, 3/4",
          note: "Marks: (M1) common denominator, (A1) all four converted, (A1) correct order in the original form.",
        },
      ],
    },
    {
      n: 7,
      section: "A",
      instruction: "Give each answer in its simplest form.",
      parts: [
        { l: "a", marks: 2, q: m`\(\dfrac{2}{5} + \dfrac{3}{10}\)`, lines: 2, restate: "2/5 + 3/10", steps: [m`\(\dfrac{4}{10} + \dfrac{3}{10}\)`], final: "7/10" },
        {
          l: "b", marks: 3, q: m`\(\dfrac{5}{6} + \dfrac{3}{4}\)`, lines: 3, restate: "5/6 + 3/4",
          steps: [m`LCM is 12: \(\dfrac{10}{12} + \dfrac{9}{12} = \dfrac{19}{12}\)`, m`\(\dfrac{19}{12} = 1\tfrac{7}{12}\)`], final: "1 7/12",
          note: "Marks: (M1) common denominator 12, (A1) 19/12, (A1) 1 7/12.",
        },
        { l: "c", marks: 2, q: m`\(\dfrac{7}{8} - \dfrac{1}{3}\)`, lines: 2, restate: "7/8 − 1/3", steps: [m`LCM is 24: \(\dfrac{21}{24} - \dfrac{8}{24}\)`], final: "13/24" },
        {
          l: "d", marks: 3, q: m`\(2\tfrac{1}{3} + 1\tfrac{3}{4}\)`, lines: 3, restate: "2 1/3 + 1 3/4",
          steps: [m`Whole numbers: \(2 + 1 = 3\).`, m`Fractions: \(\dfrac{4}{12} + \dfrac{9}{12} = \dfrac{13}{12} = 1\tfrac{1}{12}\).`, m`\(3 + 1\tfrac{1}{12} = 4\tfrac{1}{12}\)`], final: "4 1/12",
        },
        {
          l: "e", marks: 3, q: m`\(5\tfrac{1}{6} - 2\tfrac{3}{4}\)`, lines: 3, restate: "5 1/6 − 2 3/4",
          steps: [m`Common denominator 12: \(5\tfrac{2}{12} - 2\tfrac{9}{12}\).`, m`Borrow 1: \(4\tfrac{14}{12} - 2\tfrac{9}{12} = 2\tfrac{5}{12}\).`], final: "2 5/12",
          note: "Check with improper fractions: 31/6 − 11/4 = 62/12 − 33/12 = 29/12 = 2 5/12.",
        },
      ],
    },
    {
      n: 8,
      section: "A",
      instruction: "Cancel where you can. Give each answer in its simplest form.",
      parts: [
        { l: "a", marks: 2, q: m`\(\dfrac{2}{3} \times \dfrac{3}{4}\)`, lines: 2, restate: "2/3 × 3/4", steps: [m`Cancel the 3s and divide 2 and 4 by 2: \(\dfrac{1}{1} \times \dfrac{1}{2}\).`], final: "1/2" },
        {
          l: "b", marks: 2, q: m`\(\dfrac{8}{15} \times \dfrac{5}{12}\)`, lines: 2, restate: "8/15 × 5/12",
          steps: [m`Cancel 8 and 12 by 4: \(\dfrac{2}{15} \times \dfrac{5}{3}\).`, m`Cancel 5 and 15 by 5: \(\dfrac{2}{3} \times \dfrac{1}{3} = \dfrac{2}{9}\).`], final: "2/9",
        },
        {
          l: "c", marks: 3, q: m`\(2\tfrac{1}{2} \times 1\tfrac{3}{5}\)`, lines: 3, restate: "2 1/2 × 1 3/5",
          steps: [m`Improper fractions: \(\dfrac{5}{2} \times \dfrac{8}{5}\).`, m`Cancel the 5s and divide 8 and 2 by 2: \(\dfrac{1}{1} \times \dfrac{4}{1} = 4\).`], final: "4",
          note: "Marks: (M1) both changed to improper fractions, (M1) multiply, (A1) 4.",
        },
      ],
    },
    {
      n: 9,
      section: "A",
      parts: [
        {
          l: "a", marks: 2, q: m`\(\dfrac{3}{4} \div \dfrac{2}{3}\)`, lines: 2, restate: "3/4 ÷ 2/3",
          steps: [m`\(\dfrac{3}{4} \times \dfrac{3}{2} = \dfrac{9}{8}\)`, m`\(\dfrac{9}{8} = 1\tfrac{1}{8}\)`], final: "1 1/8",
        },
        {
          l: "b", marks: 2, q: m`\(\dfrac{3}{5} \div 6\)`, lines: 2, restate: "3/5 ÷ 6",
          steps: [m`\(\dfrac{3}{5} \times \dfrac{1}{6}\). Cancel 3 and 6 by 3: \(\dfrac{1}{5} \times \dfrac{1}{2}\).`], final: "1/10",
        },
        {
          l: "c", marks: 3, q: m`\(3\tfrac{1}{3} \div 1\tfrac{1}{9}\)`, lines: 3, restate: "3 1/3 ÷ 1 1/9",
          steps: [m`Improper fractions: \(\dfrac{10}{3} \div \dfrac{10}{9}\).`, m`\(\dfrac{10}{3} \times \dfrac{9}{10}\). Cancel the 10s and divide 9 and 3 by 3: \(\dfrac{1}{1} \times \dfrac{3}{1} = 3\).`], final: "3",
        },
        {
          l: "d", marks: 2, q: m`\(6 \div \dfrac{3}{4}\)`, lines: 2, restate: "6 ÷ 3/4",
          steps: [m`\(\dfrac{6}{1} \times \dfrac{4}{3}\). Cancel 6 and 3 by 3: \(\dfrac{2}{1} \times \dfrac{4}{1} = 8\).`], final: "8",
          note: "Meaning: there are 8 pieces of size 3/4 in 6.",
        },
      ],
    },
    {
      n: 10,
      section: "A",
      parts: [
        { l: "a", marks: 1, q: m`Find \(\dfrac{3}{8}\) of 72.`, lines: 1, restate: "3/8 of 72", steps: [m`\(72 \div 8 = 9\), then \(9 \times 3 = 27\).`], final: "27" },
        { l: "b", marks: 2, q: m`Find \(\dfrac{7}{12}\) of $180.`, lines: 2, restate: "7/12 of $180", steps: [m`\(180 \div 12 = 15\), then \(15 \times 7 = 105\).`], final: "$105" },
        {
          l: "c", marks: 2, q: "Write 45 minutes as a fraction of 2 hours, in its simplest form.", lines: 2, restate: "45 min out of 2 h",
          steps: ["Use the same units: 2 hours = 120 minutes.", m`\(\dfrac{45}{120}\). The HCF is 15, so \(\dfrac{3}{8}\).`], final: "3/8",
        },
      ],
    },
    {
      n: 11,
      section: "A",
      parts: [
        { l: "a", marks: 1, q: m`Write \(\dfrac{3}{8}\) as a decimal.`, lines: 1, restate: "Decimal", steps: [m`\(3 \div 8 = 0.375\)`], final: "0.375" },
        { l: "b", marks: 1, q: "Write 0.45 as a fraction in its simplest form.", lines: 1, restate: "Fraction", steps: [m`\(0.45 = \dfrac{45}{100}\), then divide by 5.`], final: "9/20" },
        { l: "c", marks: 1, q: m`Write \(\dfrac{7}{20}\) as a percentage.`, lines: 1, restate: "Percentage", steps: [m`\(\dfrac{7}{20} = \dfrac{35}{100}\)`], final: "35%" },
        {
          l: "d", marks: 2, q: m`Write in order, smallest first: \(0.6,\ \dfrac{5}{8},\ 62\%\)`, lines: 2, restate: "Order",
          steps: [m`As decimals: \(0.6,\ 0.625,\ 0.62\).`], final: "0.6, 62%, 5/8",
          note: "Marks: (M1) all in one form, (A1) correct order.",
        },
      ],
    },

    // ─── Section B: word problems ─────────────────────────────────────────────
    {
      n: 12,
      section: "B",
      ctx: ["Two lights flash together at the start. One light flashes every 8 seconds and the other every 12 seconds."],
      parts: [
        {
          l: "a", marks: 2, q: "After how many seconds do they next flash together?", lines: 2, restate: "Next time together",
          steps: ["Find the LCM of 8 and 12.", "Multiples of 12: 12, 24. 8 divides 24 (8 × 3 = 24)."], final: "24 seconds",
        },
        {
          l: "b", marks: 2, q: "How many times do they flash together in the 2 minutes after the start? Include a flash at exactly 2 minutes.", lines: 2, restate: "Times together in 2 min",
          steps: [m`2 minutes \(= 120\) seconds.`, m`\(120 \div 24 = 5\)`], final: "5 times",
        },
      ],
    },
    {
      n: 13,
      section: "B",
      ctx: ["A floor is 360 cm long and 240 cm wide. It is covered completely with identical square tiles. No tile is cut."],
      parts: [
        {
          l: "a", marks: 2, q: "Find the greatest possible side length of a tile.", lines: 2, restate: "Largest tile",
          steps: [m`The side must divide both 360 and 240, so find the HCF.`, m`\(360 = 2^3 \times 3^2 \times 5\) and \(240 = 2^4 \times 3 \times 5\), so HCF \(= 2^3 \times 3 \times 5 = 120\).`], final: "120 cm",
        },
        {
          l: "b", marks: 2, q: "How many of these tiles are needed?", lines: 2, restate: "Number of tiles",
          steps: [m`\(360 \div 120 = 3\) along the length and \(240 \div 120 = 2\) along the width.`, m`\(3 \times 2 = 6\)`], final: "6 tiles",
        },
      ],
    },
    {
      n: 14,
      section: "B",
      ctx: [m`Dara has $60. He spends \(\dfrac{1}{3}\) of it on a book and \(\dfrac{2}{5}\) of it on lunch.`],
      parts: [
        {
          l: "a", marks: 2, q: "What fraction of his money does he spend altogether?", lines: 2, restate: "Fraction spent",
          steps: [m`\(\dfrac{1}{3} + \dfrac{2}{5} = \dfrac{5}{15} + \dfrac{6}{15} = \dfrac{11}{15}\)`], final: "11/15",
        },
        {
          l: "b", marks: 2, q: "How much money does he have left?", lines: 2, restate: "Money left",
          steps: [m`Fraction left: \(1 - \dfrac{11}{15} = \dfrac{4}{15}\).`, m`\(60 \div 15 \times 4 = 16\)`], final: "$16",
          note: "Check: book $20, lunch $24, so 60 − 20 − 24 = 16.",
        },
      ],
    },
    {
      n: 15,
      section: "B",
      ctx: [m`One batch of cookies needs \(\dfrac{3}{4}\) cup of sugar.`],
      parts: [
        {
          l: "a", marks: 3, q: m`How much sugar is needed for \(2\tfrac{1}{2}\) batches?`, lines: 3, restate: "Sugar for 2 1/2 batches",
          steps: [m`\(\dfrac{3}{4} \times 2\tfrac{1}{2} = \dfrac{3}{4} \times \dfrac{5}{2} = \dfrac{15}{8}\)`, m`\(\dfrac{15}{8} = 1\tfrac{7}{8}\)`], final: "1 7/8 cups",
        },
        {
          l: "b", marks: 2, q: "A jar holds 6 cups of sugar. How many batches can be made from a full jar?", lines: 2, restate: "Batches from 6 cups",
          steps: [m`\(6 \div \dfrac{3}{4} = 6 \times \dfrac{4}{3} = 8\)`], final: "8 batches",
        },
      ],
    },
    {
      n: 16,
      section: "B",
      ctx: [m`A ribbon is \(7\tfrac{1}{2}\) m long. A piece \(2\tfrac{3}{4}\) m long is cut from it.`],
      parts: [
        {
          l: "a", marks: 3, q: "Find the length of ribbon that is left.", lines: 3, restate: "Ribbon left",
          steps: [m`\(7\tfrac{1}{2} - 2\tfrac{3}{4} = 7\tfrac{2}{4} - 2\tfrac{3}{4}\)`, m`Borrow 1: \(6\tfrac{6}{4} - 2\tfrac{3}{4} = 4\tfrac{3}{4}\).`], final: "4 3/4 m",
        },
        {
          l: "b", marks: 3, q: m`The remaining ribbon is cut into pieces that are each \(\dfrac{3}{4}\) m long. How many whole pieces can be cut, and how much ribbon is left over?`, lines: 3, restate: "Pieces of 3/4 m",
          steps: [m`\(4\tfrac{3}{4} \div \dfrac{3}{4} = \dfrac{19}{4} \times \dfrac{4}{3} = \dfrac{19}{3} = 6\tfrac{1}{3}\), so 6 whole pieces.`, m`Used: \(6 \times \dfrac{3}{4} = \dfrac{18}{4}\) m. Left over: \(\dfrac{19}{4} - \dfrac{18}{4} = \dfrac{1}{4}\) m.`],
          final: "6 pieces, 1/4 m left over",
          note: "Marks: (M1) divide by 3/4, (A1) 6 pieces, (A1) 1/4 m.",
        },
      ],
    },
    {
      n: 17,
      section: "B",
      ctx: [m`Sophea writes: \(\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{2}{5}\).`],
      parts: [
        {
          l: "a", marks: 1, q: "Explain her mistake.", lines: 2, restate: "Mistake",
          steps: ["She added the numerators and added the denominators. The denominators must first be changed to the same number, and then only the numerators are added."],
          final: "She added the denominators",
        },
        {
          l: "b", marks: 2, q: "Work out the correct answer.", lines: 2, restate: "Correct answer",
          steps: [m`LCM of 2 and 3 is 6: \(\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}\)`], final: "5/6",
        },
      ],
    },
    {
      n: 18,
      section: "B",
      ctx: [m`\(\dfrac{3}{5}\) of the books in a library are fiction. There are 144 fiction books.`],
      parts: [
        {
          l: "a", marks: 3, q: "Find the total number of books in the library.", lines: 3, restate: "Total books",
          steps: ["3 parts are 144, so 1 part is 144 ÷ 3 = 48.", m`The whole is 5 parts: \(48 \times 5 = 240\).`], final: "240 books",
          note: "Check: 3/5 of 240 = 240 ÷ 5 × 3 = 144.",
        },
        {
          l: "b", marks: 1, q: "How many books are not fiction?", lines: 1, restate: "Not fiction",
          steps: [m`\(240 - 144 = 96\)`], final: "96 books",
        },
      ],
    },
  ],
};

export default paper;
