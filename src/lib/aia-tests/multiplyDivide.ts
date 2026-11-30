import type { AiReviewPaper } from "@/lib/ai-review-papers/types";
import { part } from "@/lib/ai-review-papers/build";

const m = String.raw;

// AIA Mathematics: Multiplication and Division, Explain & Practice sheet (no calculator).
// Interleaved layout: each explanation block is followed straight away by its practice questions,
// with writing space under every part so the sheet can be printed and worked on paper.

const paper: AiReviewPaper = {
  slug: "multiply-divide",
  session: 3,
  topic: "Multiplication and Division",
  title: "Multiplication and Division",
  subtitle: "Explain & Practice Sheet",
  minutes: 75,
  lessonAnchor: "",
  layout: "interleaved",
  frame: {
    heroCourse: "AIA Mathematics",
    sheetCourse: "AIA Mathematics",
    sheetLevel: "Multiplication and Division (no calculator)",
    note: "No calculator. Read each example, then do the practice straight after it in the space provided. Tap Show Answer to check the worked solution.",
    instructions: [
      "Read each worked example, then answer the questions that follow it.",
      "Write your working in the space under each question. Calculators are not allowed.",
      "Show every step: marks are given for correct method.",
      "Check each answer with the inverse operation or an estimate.",
    ],
    backHref: "/courses/aia-g6-math",
    backLabel: "← Back to course",
  },

  explain: [
    {
      id: "facts-strategies",
      title: "Multiplication facts and mental strategies",
      questionNs: [1],
      points: [
        m`Multiplication and division are inverse operations: if \(a \times b = c\) then \(c \div b = a\). Use this to check every answer.`,
        m`Split a number into easier parts (the distributive rule): \(12 \times 15 = 10 \times 15 + 2 \times 15\).`,
        m`Multiply by 9 by multiplying by 10 and subtracting once: \(9 \times n = 10n - n\).`,
        m`Multiply by 5 by halving after multiplying by 10: \(5 \times n = \tfrac12(10n)\).`,
      ],
      examples: [
        { q: m`Work out \(9 \times 14\) and \(5 \times 38\).`, steps: [m`\[9 \times 14 = 10 \times 14 - 14 = 140 - 14 = 126\]`, m`\[5 \times 38 = \tfrac12(380) = 190\]`], answer: "126 and 190" },
        { q: m`Work out \(13 \times 16\) by splitting 13.`, steps: [m`\[13 \times 16 = 10 \times 16 + 3 \times 16 = 160 + 48 = 208\]`], answer: "208" },
      ],
    },
    {
      id: "powers-of-ten",
      title: "Multiplying and dividing by 10, 100 and 1000",
      questionNs: [2],
      points: [
        "Multiplying by 10, 100 or 1000 moves every digit 1, 2 or 3 places to the left. Dividing moves every digit the same number of places to the right.",
        "The digits do not change. Fill empty places with 0 and keep the decimal point in the right position.",
        m`To multiply by a number such as 40, multiply by 4, then by 10: \(25 \times 40 = (25 \times 4) \times 10\).`,
        m`To divide by 200, divide both numbers by 100 first: \(8000 \div 200 = 80 \div 2\).`,
      ],
      table: {
        head: ["Calculation", "Digits move", "Answer"],
        rows: [
          [m`\(3.6 \times 100\)`, "2 places left", "360"],
          [m`\(4500 \div 1000\)`, "3 places right", "4.5"],
          [m`\(0.07 \times 10\)`, "1 place left", "0.7"],
        ],
      },
      examples: [
        { q: m`Work out \(35 \times 20\) and \(9000 \div 300\).`, steps: [m`\[35 \times 20 = (35 \times 2) \times 10 = 70 \times 10 = 700\]`, m`\[9000 \div 300 = 90 \div 3 = 30\]`], answer: "700 and 30" },
      ],
    },
    {
      id: "written-multiplication",
      title: "Written multiplication",
      questionNs: [3],
      points: [
        "Write the larger number on top. Multiply it by each digit of the other number, starting with the units digit.",
        "For the tens digit, write 0 in the units place first (or multiply by the whole tens value, such as 20). For the hundreds digit, write two zeros.",
        "Add the rows to get the product.",
        "Estimate first by rounding both numbers. Your answer must be close to the estimate.",
      ],
      examples: [
        {
          q: m`Work out \(346 \times 27\).`,
          steps: [
            m`Estimate: \(300 \times 30 = 9000\).`,
            m`\[346 \times 7 = 2422\]`,
            m`\[346 \times 20 = 6920\]`,
            m`\[2422 + 6920 = 9342\]`,
          ],
          answer: "9342, which is close to the estimate 9000",
        },
      ],
    },
    {
      id: "short-division",
      title: "Short division (bus stop method)",
      questionNs: [4],
      points: [
        "Use short division when the divisor is a number you know from the times tables (up to 12).",
        "Divide each digit of the dividend in turn from the left. Write the whole number answer above, and carry the remainder to the next digit as tens.",
        "If a remainder is left at the end, write it after the quotient.",
        m`Check: quotient \(\times\) divisor + remainder = dividend.`,
      ],
      examples: [
        {
          q: m`Work out \(758 \div 6\).`,
          steps: [
            m`\(7 \div 6 = 1\), remainder 1. Carry 1 to make 15.`,
            m`\(15 \div 6 = 2\), remainder 3. Carry 3 to make 38.`,
            m`\(38 \div 6 = 6\), remainder 2.`,
            m`Check: \(126 \times 6 + 2 = 756 + 2 = 758\).`,
          ],
          answer: "126 remainder 2",
        },
      ],
    },
    {
      id: "long-division",
      title: "Long division",
      questionNs: [5],
      points: [
        "Use long division when the divisor is larger than 12. Write the multiples of the divisor beside the working to help.",
        "Repeat four steps: divide, multiply, subtract, bring down the next digit.",
        "Write the remainder as a whole number if the question asks for one.",
        m`Check by multiplying: quotient \(\times\) divisor + remainder = dividend.`,
      ],
      examples: [
        {
          q: m`Work out \(3276 \div 12\).`,
          steps: [
            m`\(32 \div 12 = 2\): \(2 \times 12 = 24\), \(32 - 24 = 8\). Bring down 7 to make 87.`,
            m`\(87 \div 12 = 7\): \(7 \times 12 = 84\), \(87 - 84 = 3\). Bring down 6 to make 36.`,
            m`\(36 \div 12 = 3\): \(3 \times 12 = 36\), \(36 - 36 = 0\).`,
            m`Check: \(273 \times 12 = 3276\).`,
          ],
          answer: "273",
        },
      ],
    },
    {
      id: "decimals",
      title: "Multiplying and dividing decimals",
      questionNs: [6],
      points: [
        "Multiplying: ignore the decimal points and multiply as whole numbers. Then count the decimal places in both numbers together and give the answer that many decimal places.",
        "Dividing: make the divisor a whole number by multiplying both numbers by 10, 100 and so on. Then divide as whole numbers.",
        "Estimate to check the size of the answer, for example \(3.4 \times 2.6\) is close to \(3 \times 3 = 9\).",
      ],
      examples: [
        { q: m`Work out \(3.4 \times 2.6\).`, steps: [m`\[34 \times 26 = 884\]`, m`1 decimal place in 3.4 and 1 in 2.6, so 2 in the answer: \(8.84\).`], answer: "8.84, close to the estimate 9" },
        { q: m`Work out \(7.2 \div 0.4\).`, steps: [m`Multiply both numbers by 10: \(72 \div 4\).`, m`\[72 \div 4 = 18\]`], answer: "18" },
      ],
    },
    {
      id: "word-problems",
      title: "Word problems and remainders",
      questionNs: [7],
      points: [
        m`Key words for multiplication: each, groups of, times, per, cost of several items. Key words for division: share equally, how many in each, how many groups, split.`,
        "Write the calculation first, then the answer with units.",
        "Read what the remainder means. If every person or item needs a place, round up (buses needed). If only complete groups count, keep the whole number (full trays).",
      ],
      examples: [
        { q: "230 people go on a trip. Each minibus holds 25 people. How many minibuses are needed?", steps: [m`\[230 \div 25 = 9 \text{ remainder } 5\]`, "9 minibuses leave 5 people behind, so one more is needed."], answer: "10 minibuses" },
        { q: "Rice costs $1.80 per kilogram. Find the cost of 15 kg.", steps: [m`\[1.80 \times 15 = 27.00\]`], answer: "$27" },
      ],
    },
  ],

  questions: [
    {
      n: 1,
      instruction: "Write each answer. Use the strategy shown in the example above.",
      parts: [
        part("a", 1, m`\(7 \times 8\)`, [m`\[7 \times 8 = 56\]`], "56", "Marks: (A1) correct product.", undefined, 2),
        part("b", 1, m`\(9 \times 14\)`, [m`\[9 \times 14 = 10 \times 14 - 14 = 140 - 14 = 126\]`], "126", "Marks: (A1) correct product.", undefined, 2),
        part("c", 1, m`\(5 \times 38\)`, [m`\[5 \times 38 = \tfrac12(10 \times 38) = \tfrac12(380) = 190\]`], "190", "Marks: (A1) correct product.", undefined, 2),
        part("d", 1, m`\(12 \times 15\)`, [m`\[12 \times 15 = 10 \times 15 + 2 \times 15 = 150 + 30 = 180\]`], "180", "Marks: (A1) correct product.", undefined, 2),
        part("e", 1, m`\(56 \div 7\)`, [m`\[56 \div 7 = 8 \text{ because } 7 \times 8 = 56\]`], "8", "Marks: (A1) 8.", undefined, 2),
        part("f", 1, m`\(144 \div 12\)`, [m`\[144 \div 12 = 12 \text{ because } 12 \times 12 = 144\]`], "12", "Marks: (A1) 12.", undefined, 2),
      ],
    },
    {
      n: 2,
      instruction: "Write each answer. Do not use a calculator.",
      parts: [
        part("a", 1, m`\(47 \times 100\)`, [m`\[47 \times 100 = 4700\]`, m`Move each digit 2 places left: 47 becomes 4700.`], "4700", "Marks: (A1) correct answer.", undefined, 1),
        part("b", 1, m`\(3.6 \times 1000\)`, [m`\[3.6 \times 1000 = 3600\]`, m`Move each digit 3 places left: 3.6 becomes 3600.`], "3600", "Marks: (A1) correct answer.", undefined, 1),
        part("c", 1, m`\(5200 \div 100\)`, [m`\[5200 \div 100 = 52\]`, m`Move each digit 2 places right: 5200 becomes 52.`], "52", "Marks: (A1) correct answer.", undefined, 1),
        part("d", 1, m`\(6.5 \div 10\)`, [m`\[6.5 \div 10 = 0.65\]`, m`Move each digit 1 place right: 6.5 becomes 0.65.`], "0.65", "Marks: (A1) correct answer.", undefined, 1),
        part("e", 1, m`\(0.042 \times 1000\)`, [m`\[0.042 \times 1000 = 42\]`, m`Move each digit 3 places left: 0.042 becomes 42.`], "42", "Marks: (A1) correct answer.", undefined, 1),
        part("f", 1, m`\(350 \div 1000\)`, [m`\[350 \div 1000 = 0.35\]`, m`Move each digit 3 places right: 350 becomes 0.35.`], "0.35", "Marks: (A1) correct answer.", undefined, 1),
        part("g", 1, m`\(25 \times 40\)`, [m`\[25 \times 40 = 1000\]`, m`25 \times 4 = 100, then \times 10 gives 1000.`], "1000", "Marks: (A1) correct answer.", undefined, 1),
        part("h", 1, m`\(8000 \div 200\)`, [m`\[8000 \div 200 = 40\]`, m`80 \div 2 = 40 after dividing both numbers by 100.`], "40", "Marks: (A1) correct answer.", undefined, 1),
      ],
    },
    {
      n: 3,
      instruction: "Use written multiplication. Show each row of working. Estimate first to check your answer.",
      parts: [
        part("a", 2, m`\(237 \times 6\)`, [m`\[237 \times 6 = 1422\]`], "1422", "Marks: (M1) correct method with place value, (A1) correct product.", undefined, 4),
        part("b", 2, m`\(418 \times 7\)`, [m`\[418 \times 7 = 2926\]`], "2926", "Marks: (M1) correct method with place value, (A1) correct product.", undefined, 4),
        part("c", 2, m`\(346 \times 27\)`, [m`\[346 \times 7 = 2422\]`, m`\[346 \times 20 = 6920\]`, m`\[2422 + 6920 = 9342\]`, m`Estimate check: 300 \times 30 is close to 9000.`], "9342", "Marks: (M1) correct method with place value, (A1) correct product.", undefined, 8),
        part("d", 2, m`\(508 \times 34\)`, [m`\[508 \times 4 = 2032\]`, m`\[508 \times 30 = 15\ 240\]`, m`\[2032 + 15\ 240 = 17\ 272\]`, m`Estimate check: 500 \times 30 is close to 15\ 000.`], "17 272", "Marks: (M1) correct method with place value, (A1) correct product.", undefined, 8),
        part("e", 2, m`\(1249 \times 53\)`, [m`\[1249 \times 3 = 3747\]`, m`\[1249 \times 50 = 62\ 450\]`, m`\[3747 + 62\ 450 = 66\ 197\]`, m`Estimate check: 1000 \times 50 is close to 50\ 000.`], "66 197", "Marks: (M1) correct method with place value, (A1) correct product.", undefined, 8),
        part("f", 2, m`\(372 \times 205\)`, [m`\[372 \times 5 = 1860\]`, m`\[372 \times 200 = 74\ 400\]`, m`\[1860 + 74\ 400 = 76\ 260\]`, m`Estimate check: 400 \times 200 is close to 80\ 000.`], "76 260", "Marks: (M1) correct method with place value, (A1) correct product.", undefined, 8),
      ],
    },
    {
      n: 4,
      instruction: "Use short division. Write any remainder after the quotient.",
      parts: [
        part("a", 2, m`\(756 \div 6\)`, [m`\[7 \div 6 = 1, remainder 1\]`, m`\[15 \div 6 = 2, remainder 3\]`, m`\[36 \div 6 = 6\]`, m`\[\text{Check: } 126 \times 6 = 756\]`], "126", "Marks: (M1) correct short division method, (A1) correct quotient.", undefined, 4),
        part("b", 2, m`\(1248 \div 8\)`, [m`\[12 \div 8 = 1, remainder 4\]`, m`\[44 \div 8 = 5, remainder 4\]`, m`\[48 \div 8 = 6\]`, m`\[\text{Check: } 156 \times 8 = 1248\]`], "156", "Marks: (M1) correct short division method, (A1) correct quotient.", undefined, 4),
        part("c", 2, m`\(3405 \div 5\)`, [m`\[34 \div 5 = 6, remainder 4\]`, m`\[40 \div 5 = 8\]`, m`\[5 \div 5 = 1\]`, m`\[\text{Check: } 681 \times 5 = 3405\]`], "681", "Marks: (M1) correct short division method, (A1) correct quotient.", undefined, 4),
        part("d", 2, m`\(925 \div 4\)`, [m`\[9 \div 4 = 2, remainder 1\]`, m`\[12 \div 4 = 3\]`, m`\[5 \div 4 = 1, remainder 1\]`, m`\[\text{Check: } 231 \times 4 + 1 = 925\]`], "231 remainder 1", "Marks: (M1) correct short division method, (A1) correct quotient and remainder.", undefined, 4),
        part("e", 2, m`\(6307 \div 7\)`, [m`\[63 \div 7 = 9\]`, m`\[0 \div 7 = 0\]`, m`\[7 \div 7 = 1\]`, m`\[\text{Check: } 901 \times 7 = 6307\]`], "901", "Marks: (M1) correct short division method, (A1) correct quotient.", undefined, 4),
        part("f", 2, m`\(4000 \div 9\)`, [m`\[40 \div 9 = 4, remainder 4\]`, m`\[40 \div 9 = 4, remainder 4\]`, m`\[40 \div 9 = 4, remainder 4\]`, m`\[\text{Check: } 444 \times 9 + 4 = 4000\]`], "444 remainder 4", "Marks: (M1) correct short division method, (A1) correct quotient and remainder.", undefined, 4),
      ],
    },
    {
      n: 5,
      instruction: "Use long division. Show every subtraction. Write any remainder as a whole number.",
      parts: [
        part("a", 2, m`\(612 \div 12\)`, [m`\[61 \div 12: \ 5 \times 12 = 60, \ 61 - 60 = 1\]`, m`\[12 \div 12: \ 1 \times 12 = 12, \ 12 - 12 = 0\]`, m`\[\text{Check: } 51 \times 12 = 612\]`], "51", "Marks: (M1) correct long division method, (A1) correct quotient.", undefined, 9),
        part("b", 2, m`\(3276 \div 12\)`, [m`\[32 \div 12: \ 2 \times 12 = 24, \ 32 - 24 = 8\]`, m`\[87 \div 12: \ 7 \times 12 = 84, \ 87 - 84 = 3\]`, m`\[36 \div 12: \ 3 \times 12 = 36, \ 36 - 36 = 0\]`, m`\[\text{Check: } 273 \times 12 = 3276\]`], "273", "Marks: (M1) correct long division method, (A1) correct quotient.", undefined, 9),
        part("c", 3, m`\(4784 \div 23\)`, [m`\[47 \div 23: \ 2 \times 23 = 46, \ 47 - 46 = 1\]`, m`\[18 \div 23: \ 0 \times 23 = 0, \ 18 - 0 = 18\]`, m`\[184 \div 23: \ 8 \times 23 = 184, \ 184 - 184 = 0\]`, m`\[\text{Check: } 208 \times 23 = 4784\]`], "208", "Marks: (M1) correct long division method, (A1) correct quotient.", undefined, 9),
        part("d", 3, m`\(9176 \div 31\)`, [m`\[91 \div 31: \ 2 \times 31 = 62, \ 91 - 62 = 29\]`, m`\[297 \div 31: \ 9 \times 31 = 279, \ 297 - 279 = 18\]`, m`\[186 \div 31: \ 6 \times 31 = 186, \ 186 - 186 = 0\]`, m`\[\text{Check: } 296 \times 31 = 9176\]`], "296", "Marks: (M1) correct long division method, (A1) correct quotient.", undefined, 9),
        part("e", 3, m`\(5000 \div 36\)`, [m`\[50 \div 36: \ 1 \times 36 = 36, \ 50 - 36 = 14\]`, m`\[140 \div 36: \ 3 \times 36 = 108, \ 140 - 108 = 32\]`, m`\[320 \div 36: \ 8 \times 36 = 288, \ 320 - 288 = 32\]`, m`\[\text{Check: } 138 \times 36 + 32 = 5000\]`], "138 remainder 32", "Marks: (M1) correct long division method, (A1) correct quotient and remainder.", undefined, 9),
        part("f", 3, m`\(7548 \div 18\)`, [m`\[75 \div 18: \ 4 \times 18 = 72, \ 75 - 72 = 3\]`, m`\[34 \div 18: \ 1 \times 18 = 18, \ 34 - 18 = 16\]`, m`\[168 \div 18: \ 9 \times 18 = 162, \ 168 - 162 = 6\]`, m`\[\text{Check: } 419 \times 18 + 6 = 7548\]`], "419 remainder 6", "Marks: (M1) correct long division method, (A1) correct quotient and remainder.", undefined, 9),
      ],
    },
    {
      n: 6,
      instruction: "Work out each answer. Do not use a calculator.",
      parts: [
        part("a", 2, m`\(0.6 \times 0.4\)`, [m`\[6 \times 4 = 24\]`, m`\[\text{2 decimal places in total: } 0.24\]`], "0.24", "Marks: (M1) multiply as whole numbers, (A1) decimal point placed correctly.", undefined, 5),
        part("b", 2, m`\(3.4 \times 2.6\)`, [m`\[34 \times 26 = 884\]`, m`\[\text{2 decimal places in total: } 8.84\]`], "8.84", "Marks: (M1) multiply as whole numbers, (A1) decimal point placed correctly.", undefined, 5),
        part("c", 2, m`\(12.5 \times 0.8\)`, [m`\[125 \times 8 = 1000\]`, m`\[\text{2 decimal places in total: } 10.00 = 10\]`], "10", "Marks: (M1) multiply as whole numbers, (A1) decimal point placed correctly.", undefined, 5),
        part("d", 2, m`\(4.8 \div 0.6\)`, [m`\[\text{Multiply both by 10: } 48 \div 6\]`, m`\[48 \div 6 = 8\]`], "8", "Marks: (M1) make the divisor a whole number, (A1) correct quotient.", undefined, 5),
        part("e", 2, m`\(7.2 \div 0.04\)`, [m`\[\text{Multiply both by 100: } 720 \div 4\]`, m`\[720 \div 4 = 180\]`], "180", "Marks: (M1) make the divisor a whole number, (A1) correct quotient.", undefined, 5),
        part("f", 2, m`\(0.36 \div 0.9\)`, [m`\[\text{Multiply both by 10: } 3.6 \div 9\]`, m`\[3.6 \div 9 = 0.4\]`], "0.4", "Marks: (M1) make the divisor a whole number, (A1) correct quotient.", undefined, 5),
      ],
    },
    {
      n: 7,
      instruction: "Write the calculation you use, then the answer with units.",
      parts: [
        part("a", 2, m`A school orders 24 boxes of pens. Each box has 18 pens. How many pens are ordered?`, [m`\[24 \times 18 = 432\]`], "432 pens", "Marks: (M1) correct operation, (A1) correct answer with units.", undefined, 6),
        part("b", 2, m`1365 sweets are shared equally among 15 children. How many sweets does each child get?`, [m`\[1365 \div 15 = 91\]`], "91 sweets", "Marks: (M1) correct operation, (A1) correct answer with units.", undefined, 6),
        part("c", 2, m`250 students go on a trip. Each bus holds 28 students. How many buses are needed?`, [m`\[250 \div 28 = 8 \text{ remainder } 26\]`, m`8 buses leave 26 students behind, so one more bus is needed.`], "9 buses", "Marks: (M1) 250 divided by 28, (A1) 9 buses. Rounding down to 8 loses the A mark.", undefined, 6),
        part("d", 2, m`One notebook costs $2.75. Find the cost of 12 notebooks.`, [m`\[2.75 \times 12 = 33\]`], "$33", "Marks: (M1) correct operation, (A1) correct answer with units.", undefined, 6),
        part("e", 2, m`A ribbon 7.5 m long is cut into pieces of 0.3 m. How many pieces are there?`, [m`\[7.5 \div 0.3 = 75 \div 3 = 25\]`], "25 pieces", "Marks: (M1) correct operation, (A1) correct answer with units.", undefined, 6),
        part("f", 2, m`1000 eggs are packed in trays of 30. How many full trays are there, and how many eggs are left over?`, [m`\[1000 \div 30 = 33 \text{ remainder } 10\]`], "33 full trays, 10 eggs left", "Marks: (M1) 1000 divided by 30, (A1) 33 trays, (A1) 10 left over.", undefined, 6),
      ],
    },
  ],
};

export default paper;
