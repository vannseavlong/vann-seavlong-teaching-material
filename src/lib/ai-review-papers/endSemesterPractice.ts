import type { AiReviewPaper } from "./types";
import { part } from "./build";

const m = String.raw;

// Session 34: End of Semester practice paper (72 marks), mixed AI SL Unit 1 (loans, savings) and Unit 3
// (trigonometry, 3D solids, arc and sector). Questions from the IB Questionbank practice set; worked
// solutions and diagrams written for this course.
const paper: AiReviewPaper = {
  slug: "past-paper-end-of-semester",
  session: 34,
  topic: "End of Semester Practice",
  title: "End of Semester Practice Paper",
  subtitle: "Summative Revision, Session 34 (72 marks)",
  minutes: 80,
  lessonAnchor: "shapes",
  lessonHref: "/ai/unit-3/lesson",
  source: m`Questions: IB Questionbank, © International Baccalaureate Organization 2026. The set came without a mark scheme, so the worked solutions and diagrams are written for this course.`,
  questions: [
    {
      n: 1, section: "A", ref: "11 marks",
      instruction: "Use the GDC. Give answers to the nearest cent unless told otherwise.",
      ctx: [m`Paul wants to buy a car. He takes out a loan of \(\$7000\) at \(8\%\) interest, compounded annually. He considers two options to repay the loan.`, m`Option 1: pay \(\$200\) each month until the loan is fully repaid. Option 2: make \(24\) equal monthly payments.`],
      parts: [
        part("a.i", 3, m`Use option 1 to calculate the number of months Paul needs to repay the loan.`, [
          m`The monthly rate equivalent to \(8\%\) per year is \(1.08^{1/12} - 1 = 0.64340\%\), so the nominal rate is \(12 \times 0.64340 = 7.7208\%\) compounded monthly.`,
          m`GDC: \(I\% = 7.7208,\ PV = 7000,\ PMT = -200,\ FV = 0,\ P/Y = C/Y = 12\).`,
          m`\[N = 39.78\ldots\]`,
          m`A part month is still a month Paul must pay, so round up.`,
        ], "40 months", "Marks: (M1) monthly rate or nominal rate equivalent to 8% annual, (M1) TVM entries with PMT negative, (A1) 40. Rounding down to 39 loses the last A mark.", undefined, 4),
        part("a.ii", 2, m`Use option 1 to calculate the total amount Paul has to pay.`, [
          m`\[40 \times 200 = \$8000\]`,
          m`Exactly, the 40th payment is only \(\$156.51\), so the true total is \(\$7956.51\). The standard answer is \(\$8000\).`,
        ], "$8000", "Marks: (M1) 40 x 200, (A1) 8000. Accept 7956.51 if the final smaller payment is shown."),
        part("b.i", 2, m`Use option 2 to calculate the amount Paul pays each month.`, [
          m`GDC: \(N = 24,\ I\% = 7.7208,\ PV = 7000,\ FV = 0,\ P/Y = C/Y = 12\).`,
          m`\[PMT = -315.70\]`,
        ], "$315.70", "Marks: (M1) TVM with N = 24 and the monthly equivalent rate, (A1) 315.70. Using I% = 8 with C/Y = 1 and P/Y = 12 gives the same value on most GDCs."),
        part("b.ii", 2, m`Use option 2 to calculate the total amount Paul has to pay.`, [
          m`\[24 \times 315.70 = \$7576.80\]`,
          m`With the unrounded payment, \(24 \times 315.7005 = \$7576.81\).`,
        ], "$7576.80", "Marks: (M1) 24 x payment, (A1) 7576.80 or 7576.81."),
        part("c.i", 1, m`Give a reason why Paul might choose option 1.`, [
          m`The monthly payment of \(\$200\) is smaller than \(\$315.70\), so it is easier to afford each month.`,
        ], "Lower monthly payment", "Marks: (A1) any valid reason about affordability or cash flow."),
        part("c.ii", 1, m`Give a reason why Paul might choose option 2.`, [
          m`The total paid, about \(\$7576.80\), is less than \(\$8000\), and the loan is cleared in \(24\) months instead of \(40\).`,
        ], "Lower total cost, repaid sooner", "Marks: (A1) any valid reason about total cost or time."),
      ],
    },
    {
      n: 2, section: "A", ref: "7 marks",
      instruction: "Use the GDC. Give answers correct to two decimal places.",
      ctx: [m`Pierre invests \(1500\) euros (EUR) at the end of each month for \(10\) years into a savings plan that pays a nominal annual interest rate of \(3.6\%\) compounded monthly.`],
      parts: [
        part("a", 3, m`Calculate the value of Pierre's savings plan at the end of the \(10\) years.`, [
          m`GDC: \(N = 120,\ I\% = 3.6,\ PV = 0,\ PMT = -1500,\ P/Y = C/Y = 12\), payments at the end of each period.`,
          m`\[FV = 216\,278.58\ \text{EUR}\]`,
        ], "216 278.58 EUR", "Marks: (M1) N = 120 and I% = 3.6, (M1) PMT = -1500 with end-of-period setting, (A1) 216 278.58."),
        part("b", 4, m`At the end of the \(10\) years Pierre withdraws \(100\,000\) EUR. He invests the remainder in an account for \(15\) years at a nominal annual rate of \(4.5\%\) compounded quarterly. Calculate the amount in this account at the end of this time.`, [
          m`Remainder: \(216\,278.58 - 100\,000 = 116\,278.58\).`,
          m`GDC: \(N = 15,\ I\% = 4.5,\ PV = -116\,278.58,\ PMT = 0,\ P/Y = 1,\ C/Y = 4\).`,
          m`\[FV = 227\,515.93\ \text{EUR}\]`,
        ], "227 515.93 EUR", "Marks: (A1) 116 278.58, (M1) 15 years with C/Y = 4, (M1) PV entered as a negative value, (A1) 227 515.93. Using the rounded 116 278.58 gives 227 515.92 or 227 515.93, accept both."),
      ],
    },
    {
      n: 3, section: "B", ref: "5 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures.",
      figure: { src: "/review/end-semester-q3.svg", alt: "Triangle RST with RS 39 cm, ST 40 cm and TR 46 cm", width: 580, height: 240 },
      ctx: [m`Triangle \(RST\) has \(RS = 39\ \text{cm}\), \(ST = 40\ \text{cm}\) and \(TR = 46\ \text{cm}\).`],
      parts: [
        part("a", 3, m`Find the size of angle \(T\hat{R}S\).`, [
          m`\[\cos T\hat{R}S = \dfrac{39^2 + 46^2 - 40^2}{2(39)(46)} = \dfrac{2037}{3588}\]`,
          m`\[T\hat{R}S = 55.4^{\circ}\]`,
        ], "55.4°", "Marks: (M1) cosine rule with 40 opposite the angle, (A1) correct substitution, (A1) 55.4."),
        part("b", 2, m`Find the area of the triangle \(RST\).`, [
          m`\[A = \tfrac12(39)(46)\sin 55.41^{\circ} = 738\ \text{cm}^2\]`,
        ], "738 cm²", "Marks: (M1) half ab sin C with the two sides that enclose the angle, (A1) 738."),
      ],
    },
    {
      n: 4, section: "B", ref: "6 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures.",
      figure: { src: "/review/end-semester-q4.svg", alt: "Toy crane triangle ABC with AB 25 cm, AC 15 cm and angle BAC 22 degrees", width: 580, height: 260 },
      ctx: [m`The diagram shows a toy crane. \(AB = 25\ \text{cm}\), \(AC = 15\ \text{cm}\) and \(B\hat{A}C = 22^{\circ}\).`],
      parts: [
        part("a", 3, m`Calculate \(BC\).`, [
          m`\[BC^2 = 25^2 + 15^2 - 2(25)(15)\cos 22^{\circ}\]`,
          m`\[BC^2 = 154.6 \Rightarrow BC = 12.4\ \text{cm}\]`,
        ], "12.4 cm", "Marks: (M1) cosine rule, (A1) correct substitution, (A1) 12.4."),
        part("b", 3, m`Given that \(A\hat{B}C\) is acute, calculate \(A\hat{B}C\).`, [
          m`\[\dfrac{\sin A\hat{B}C}{15} = \dfrac{\sin 22^{\circ}}{12.43}\]`,
          m`\[\sin A\hat{B}C = 0.4520 \Rightarrow A\hat{B}C = 26.9^{\circ}\]`,
        ], "26.9°", "Marks: (M1) sine rule, (A1) correct substitution, (A1) 26.9. The acute condition rejects 153.1."),
      ],
    },
    {
      n: 5, section: "B", ref: "7 marks",
      instruction: "Give your answer correct to three significant figures.",
      figure: { src: "/review/end-semester-q5.svg", alt: "Box 90 cm by 42 cm by 34 cm with a half-cylinder lid on top", width: 580, height: 290 },
      ctx: [m`A storage container is a box of length \(90\ \text{cm}\), width \(42\ \text{cm}\) and height \(34\ \text{cm}\), with a lid in the shape of a half-cylinder. The lid fits the top of the box exactly. The whole exterior surface is painted.`],
      parts: [
        part("", 7, m`Find the area to be painted.`, [
          m`The half-cylinder has diameter \(42\), so radius \(r = 21\) and length \(90\).`,
          m`Base: \(90 \times 42 = 3780\).`,
          m`Two long sides: \(2 \times 90 \times 34 = 6120\). Two ends: \(2 \times 42 \times 34 = 2856\).`,
          m`Curved lid: \(\pi r \times 90 = \pi(21)(90) = 5937.6\).`,
          m`Two semicircular lid ends: \(2 \times \tfrac12 \pi (21)^2 = 1385.4\).`,
          m`\[3780 + 6120 + 2856 + 5937.6 + 1385.4 = 20\,079\ \text{cm}^2\]`,
          m`Assumption: the base is painted, since the whole exterior is.`,
        ], "20 100 cm²", "Marks: (A1) radius 21, (A1) box faces 3780, 6120, 2856, (M1) curved area half of 2 pi r h, (A1) 5937.6, (M1) semicircle ends, (A1) 1385.4, (A1) 20 100 (3 s.f.). Accept 16 300 if the base is excluded, with the reason stated.", undefined, 6),
      ],
    },
    {
      n: 6, section: "B", ref: "5 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures.",
      figure: { src: "/review/end-semester-q6.svg", alt: "Triangle MBS with MB 1670 km, BS 1550 km and MS 1660 km", width: 580, height: 265 },
      ctx: [m`The Bermuda Triangle has vertices Miami \((M)\), Bermuda \((B)\) and San Juan \((S)\). The distances, correct to three significant figures, are \(MB = 1670\ \text{km}\), \(BS = 1550\ \text{km}\) and \(MS = 1660\ \text{km}\).`],
      parts: [
        part("a", 3, m`Calculate \(\theta\), the size of angle \(M\hat{S}B\).`, [
          m`\[\cos\theta = \dfrac{1660^2 + 1550^2 - 1670^2}{2(1660)(1550)}\]`,
          m`\[\theta = 62.6^{\circ}\]`,
        ], "62.6°", "Marks: (M1) cosine rule with 1670 opposite theta, (A1) correct substitution, (A1) 62.6."),
        part("b", 2, m`Find the area of the Bermuda Triangle.`, [
          m`\[A = \tfrac12(1660)(1550)\sin 62.59^{\circ} = 1\,142\,000\]`,
          m`\[A \approx 1\,140\,000\ \text{km}^2\]`,
        ], "1 140 000 km²", "Marks: (M1) half ab sin C, (A1) 1 140 000 (3 s.f.)."),
      ],
    },
    {
      n: 7, section: "B", ref: "14 marks",
      instruction: "Give answers correct to three significant figures unless told otherwise.",
      figure: { src: "/review/end-semester-q7.svg", alt: "Right pyramid ABCDN with square base side 4.4 cm, and a cylindrical medal of radius 0.9 cm and thickness 0.2 cm", width: 620, height: 270 },
      ctx: [
        m`A small trophy is a solid right pyramid \(ABCDN\) made from silver. The base is a square of side \(4.4\ \text{cm}\). \(P\) is the midpoint of \([AD]\), \(N\hat{A}P = 66^{\circ}\) and \(NA = NB = NC = ND\). \(N\) is vertically above \(M\), the centre of the base.`,
        m`The silver is melted down to make identical cylindrical medals, each of radius \(0.9\ \text{cm}\) and thickness \(0.2\ \text{cm}\).`,
      ],
      parts: [
        part("a.i", 1, m`Write down the length of \([AP]\).`, [m`\[AP = \tfrac12(4.4) = 2.2\ \text{cm}\]`], "2.2 cm", "Marks: (A1) 2.2."),
        part("a.ii", 2, m`Find the length of \([NP]\).`, [m`Triangle \(NAP\) is right-angled at \(P\).`, m`\[NP = 2.2\tan 66^{\circ} = 4.94\ \text{cm}\]`], "4.94 cm", "Marks: (M1) tan 66 = NP/AP, (A1) 4.94."),
        part("a.iii", 1, m`Calculate the area of triangle \(NDA\).`, [m`\[\tfrac12(4.4)(4.941) = 10.9\ \text{cm}^2\]`], "10.9 cm²", "Marks: (A1) 10.9."),
        part("b", 2, m`Calculate the total surface area of the pyramid.`, [m`Base plus four congruent triangles.`, m`\[4.4^2 + 4(10.87) = 19.36 + 43.48 = 62.8\ \text{cm}^2\]`], "62.8 cm²", "Marks: (M1) base plus 4 triangles, (A1) 62.8."),
        part("c.i", 2, m`Find the length of \([MN]\).`, [m`\(M\) is the centre of the base, so \(MP = 2.2\). Triangle \(NMP\) is right-angled at \(M\).`, m`\[MN = \sqrt{4.941^2 - 2.2^2} = 4.42\ \text{cm}\]`], "4.42 cm", "Marks: (M1) Pythagoras in NMP with MP = 2.2, (A1) 4.42."),
        part("c.ii", 2, m`Hence calculate the volume of the pyramid.`, [m`\[V = \tfrac13(4.4^2)(4.4245) = 28.6\ \text{cm}^3\]`], "28.6 cm³", "Marks: (M1) one third base area times height, (A1) 28.6."),
        part("d", 4, m`Calculate the maximum number of medals that can be made from the melted silver.`, [
          m`Volume of one medal: \[\pi(0.9)^2(0.2) = 0.509\ \text{cm}^3\]`,
          m`\[\dfrac{28.55}{0.5089} = 56.1\]`,
          m`Only whole medals can be made, so round down.`,
        ], "56 medals", "Marks: (M1) pi r^2 h, (A1) 0.509, (M1) divide volumes, (A1) 56. Rounding up to 57 is not possible."),
      ],
    },
    {
      n: 8, section: "B", ref: "17 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures unless told otherwise.",
      figure: { src: "/review/end-semester-q8.svg", alt: "Quadrilateral park ABCD with path BD, and a proposed design with circular arc BED centred at A", width: 640, height: 262 },
      ctx: [
        m`A park is bounded by a fence in the shape of quadrilateral \(ABCD\). A straight path crosses the park from \(B\) to \(D\). \(AB = 85\ \text{m}\), \(AD = 85\ \text{m}\), \(BC = 40\ \text{m}\), \(C\hat{B}D = 41^{\circ}\) and \(B\hat{C}D = 120^{\circ}\).`,
      ],
      parts: [
        part("a.i", 1, m`Write down the size of angle \(B\hat{D}C\).`, [m`\[180 - 120 - 41 = 19^{\circ}\]`], "19°", "Marks: (A1) 19."),
        part("a.ii", 3, m`Hence use triangle \(BDC\) to find the length of the path \(BD\).`, [m`\[\dfrac{BD}{\sin 120^{\circ}} = \dfrac{40}{\sin 19^{\circ}}\]`, m`\[BD = 106\ \text{m}\]`], "106 m", "Marks: (M1) sine rule, (A1) correct substitution, (A1) 106."),
        part("b", 3, m`Calculate the size of angle \(B\hat{A}D\), correct to five significant figures.`, [
          m`\[\cos B\hat{A}D = \dfrac{85^2 + 85^2 - 106.40^2}{2(85)(85)}\]`,
          m`\[B\hat{A}D = 77.495^{\circ}\]`,
        ], "77.495°", "Marks: (M1) cosine rule in ABD, (A1) correct substitution, (A1) 77.495. Use the unrounded BD for five significant figures."),
        part("c", 3, m`Use \(B\hat{A}D = 77^{\circ}\). Find the area bounded by the path \(BD\) and the fences \(AB\) and \(AD\).`, [m`\[A = \tfrac12(85)(85)\sin 77^{\circ} = 3520\ \text{m}^2\]`], "3520 m²", "Marks: (M1) half ab sin C, (A1) correct substitution, (A1) 3520."),
        part("d", 1, m`The firm proposes replacing fences \(BC\) and \(CD\) by a circular arc \(BED\) with centre \(A\). Write down the distance from \(A\) to \(E\).`, [m`\(E\) lies on the arc, so \(AE\) is the radius.`], "85 m", "Marks: (A1) 85."),
        part("e", 3, m`Find the perimeter of the proposed park \(ABED\).`, [
          m`Arc \(BED = 85 \times 77 \times \dfrac{\pi}{180} = 114.2\ \text{m}\).`,
          m`\[P = 85 + 85 + 114.2 = 284\ \text{m}\]`,
        ], "284 m", "Marks: (M1) arc length r theta, (A1) 114.2, (A1) 284."),
        part("f", 3, m`Find the area of the shaded region in the proposed park.`, [
          m`The shaded region lies between the arc and the chord \(BD\): sector minus triangle.`,
          m`Sector: \(\tfrac12(85)^2\left(77 \times \dfrac{\pi}{180}\right) = 4854.9\).`,
          m`\[4854.9 - 3519.9 = 1335\ \text{m}^2\]`,
        ], "1330 m²", "Marks: (M1) sector area, (M1) subtract triangle ABD, (A1) 1330 (3 s.f.). Accept 1335 or 1340 from rounded intermediate values."),
      ],
    },
  ],
};

export default paper;
