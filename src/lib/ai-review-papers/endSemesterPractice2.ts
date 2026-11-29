import type { AiReviewPaper } from "./types";
import { part } from "./build";

const m = String.raw;

// Session 35: End of Semester practice paper 2 (72 marks). Same structure and mark scheme as session 34
// with new scenarios, numbers and shapes (silo, lamp arm, islands, garden).
const paper: AiReviewPaper = {
  slug: "past-paper-end-of-semester-2",
  session: 35,
  topic: "End of Semester Practice 2",
  title: "End of Semester Practice Paper 2",
  subtitle: "Summative Revision, Session 35 (72 marks)",
  minutes: 80,
  lessonAnchor: "shapes",
  lessonHref: "/ai/unit-3/lesson",
  source: m`Original practice questions written for this course in the style of the IB end of semester paper. Worked solutions and diagrams by the course teacher.`,
  questions: [
    {
      n: 1, section: "A", ref: "11 marks",
      instruction: "Use the GDC. Give answers to the nearest cent unless told otherwise.",
      ctx: [m`Sophea wants to buy a motorbike. She takes out a loan of \(\$5000\) at \(6\%\) interest, compounded annually. She considers two options to repay the loan.`, m`Option 1: pay \(\$150\) each month until the loan is fully repaid. Option 2: make \(30\) equal monthly payments.`],
      parts: [
        part("a.i", 3, m`Use option 1 to calculate the number of months Sophea needs to repay the loan.`, [
          m`The monthly rate equivalent to \(6\%\) per year is \(1.06^{1/12} - 1 = 0.48676\%\), so the nominal rate is \(12 \times 0.48676 = 5.8411\%\) compounded monthly.`,
          m`GDC: \(I\% = 5.8411,\ PV = 5000,\ PMT = -150,\ FV = 0,\ P/Y = C/Y = 12\).`,
          m`\[N = 36.46\ldots\]`,
          m`A part month is still a month Sophea must pay, so round up.`,
        ], "37 months", "Marks: (M1) monthly rate or nominal rate equivalent to 6% annual, (M1) TVM entries with PMT negative, (A1) 37. Rounding down to 36 loses the last A mark.", undefined, 4),
        part("a.ii", 2, m`Use option 1 to calculate the total amount Sophea has to pay.`, [
          m`\[37 \times 150 = \$5550\]`,
          m`Exactly, the 37th payment is only \(\$69.00\), so the true total is \(36 \times 150 + 69.00 = \$5469.00\). The standard answer is \(\$5550\).`,
        ], "$5550", "Marks: (M1) 37 x 150, (A1) 5550. Accept 5469 if the final smaller payment is shown."),
        part("b.i", 2, m`Use option 2 to calculate the amount Sophea pays each month.`, [
          m`GDC: \(N = 30,\ I\% = 5.8411,\ PV = 5000,\ FV = 0,\ P/Y = C/Y = 12\).`,
          m`\[PMT = -179.54\]`,
        ], "$179.54", "Marks: (M1) TVM with N = 30 and the monthly equivalent rate, (A1) 179.54."),
        part("b.ii", 2, m`Use option 2 to calculate the total amount Sophea has to pay.`, [
          m`\[30 \times 179.54 = \$5386.20\]`,
          m`With the unrounded payment, \(30 \times 179.536 = \$5386.09\).`,
        ], "$5386.20", "Marks: (M1) 30 x payment, (A1) 5386.20 or 5386.09."),
        part("c.i", 1, m`Give a reason why Sophea might choose option 1.`, [
          m`The monthly payment of \(\$150\) is smaller than \(\$179.54\), so it is easier to afford each month.`,
        ], "Lower monthly payment", "Marks: (A1) any valid reason about affordability or cash flow."),
        part("c.ii", 1, m`Give a reason why Sophea might choose option 2.`, [
          m`The total paid, about \(\$5386\), is less than \(\$5550\), and the loan is cleared in \(30\) months instead of \(37\).`,
        ], "Lower total cost, repaid sooner", "Marks: (A1) any valid reason about total cost or time."),
      ],
    },
    {
      n: 2, section: "A", ref: "7 marks",
      instruction: "Use the GDC. Give answers correct to two decimal places.",
      ctx: [m`Dara invests \(900\) US dollars (USD) at the end of each month for \(8\) years into a savings plan that pays a nominal annual interest rate of \(4.2\%\) compounded monthly.`],
      parts: [
        part("a", 3, m`Calculate the value of Dara's savings plan at the end of the \(8\) years.`, [
          m`GDC: \(N = 96,\ I\% = 4.2,\ PV = 0,\ PMT = -900,\ P/Y = C/Y = 12\), payments at the end of each period.`,
          m`\[FV = 102\,476.15\ \text{USD}\]`,
        ], "102 476.15 USD", "Marks: (M1) N = 96 and I% = 4.2, (M1) PMT = -900 with end-of-period setting, (A1) 102 476.15."),
        part("b", 4, m`At the end of the \(8\) years Dara withdraws \(20\,000\) USD. He invests the remainder in an account for \(10\) years at a nominal annual rate of \(3.8\%\) compounded quarterly. Calculate the amount in this account at the end of this time.`, [
          m`Remainder: \(102\,476.15 - 20\,000 = 82\,476.15\).`,
          m`GDC: \(N = 10,\ I\% = 3.8,\ PV = -82\,476.15,\ PMT = 0,\ P/Y = 1,\ C/Y = 4\).`,
          m`\[FV = 120\,387.48\ \text{USD}\]`,
        ], "120 387.48 USD", "Marks: (A1) 82 476.15, (M1) 10 years with C/Y = 4, (M1) PV entered as a negative value, (A1) 120 387.48."),
      ],
    },
    {
      n: 3, section: "B", ref: "5 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures.",
      figure: { src: "/review/end-semester-2-q3.svg", alt: "Triangle XYZ with XY 28 cm, YZ 35 cm and ZX 41 cm", width: 580, height: 250 },
      ctx: [m`Triangle \(XYZ\) has \(XY = 28\ \text{cm}\), \(YZ = 35\ \text{cm}\) and \(ZX = 41\ \text{cm}\).`],
      parts: [
        part("a", 3, m`Find the size of angle \(Y\hat{X}Z\).`, [
          m`\[\cos Y\hat{X}Z = \dfrac{28^2 + 41^2 - 35^2}{2(28)(41)} = \dfrac{1240}{2296}\]`,
          m`\[Y\hat{X}Z = 57.3^{\circ}\]`,
        ], "57.3°", "Marks: (M1) cosine rule with 35 opposite the angle, (A1) correct substitution, (A1) 57.3."),
        part("b", 2, m`Find the area of the triangle \(XYZ\).`, [
          m`\[A = \tfrac12(28)(41)\sin 57.31^{\circ} = 483\ \text{cm}^2\]`,
        ], "483 cm²", "Marks: (M1) half ab sin C with the two sides that enclose the angle, (A1) 483."),
      ],
    },
    {
      n: 4, section: "B", ref: "6 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures.",
      figure: { src: "/review/end-semester-2-q4.svg", alt: "Lamp arm triangle ABC with AB 21 cm, AC 14 cm and angle BAC 38 degrees", width: 580, height: 250 },
      ctx: [m`The diagram shows the frame of an adjustable lamp. \(AB = 21\ \text{cm}\), \(AC = 14\ \text{cm}\) and \(B\hat{A}C = 38^{\circ}\).`],
      parts: [
        part("a", 3, m`Calculate \(BC\).`, [
          m`\[BC^2 = 21^2 + 14^2 - 2(21)(14)\cos 38^{\circ}\]`,
          m`\[BC^2 = 173.6 \Rightarrow BC = 13.2\ \text{cm}\]`,
        ], "13.2 cm", "Marks: (M1) cosine rule, (A1) correct substitution, (A1) 13.2."),
        part("b", 3, m`Given that \(A\hat{C}B\) is obtuse, calculate \(A\hat{C}B\).`, [
          m`\[\dfrac{\sin A\hat{C}B}{21} = \dfrac{\sin 38^{\circ}}{13.18}\]`,
          m`\[\sin A\hat{C}B = 0.9810 \Rightarrow \text{acute value } 78.9^{\circ}\]`,
          m`The obtuse angle is \(180^{\circ} - 78.9^{\circ} = 101^{\circ}\).`,
        ], "101°", "Marks: (M1) sine rule, (A1) 78.9 or correct substitution, (A1) 101. The obtuse condition selects 180 minus the calculator value."),
      ],
    },
    {
      n: 5, section: "B", ref: "7 marks",
      instruction: "Give your answer correct to three significant figures.",
      figure: { src: "/review/end-semester-2-q5.svg", alt: "Silo: cylinder of radius 1.5 m and height 4 m with a cone roof of vertical height 2 m", width: 580, height: 310 },
      ctx: [m`A grain silo is a cylinder of radius \(1.5\ \text{m}\) and height \(4\ \text{m}\), with a cone-shaped roof of vertical height \(2\ \text{m}\) that fits the top exactly. The curved surface of the cylinder and the curved surface of the roof are painted. The base is not painted.`],
      parts: [
        part("", 7, m`Find the area to be painted.`, [
          m`Cylinder: \(2\pi r h = 2\pi(1.5)(4) = 37.70\).`,
          m`Slant height of the roof: \(l = \sqrt{1.5^2 + 2^2} = 2.5\).`,
          m`Cone: \(\pi r l = \pi(1.5)(2.5) = 11.78\).`,
          m`\[37.70 + 11.78 = 49.5\ \text{m}^2\]`,
        ], "49.5 m²", "Marks: (M1) curved cylinder formula, (A1) 37.7, (M1) Pythagoras for slant height, (A1) 2.5, (M1) curved cone formula, (A1) 11.8, (A1) 49.5. No marks for including the base or the circle under the cone.", undefined, 6),
      ],
    },
    {
      n: 6, section: "B", ref: "5 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures.",
      figure: { src: "/review/end-semester-2-q6.svg", alt: "Triangle PQR with PQ 312 km, QR 275 km and RP 190 km", width: 580, height: 260 },
      ctx: [m`Three islands \(P\), \(Q\) and \(R\) form a triangle. The distances, correct to three significant figures, are \(PQ = 312\ \text{km}\), \(QR = 275\ \text{km}\) and \(RP = 190\ \text{km}\).`],
      parts: [
        part("a", 3, m`Calculate \(\theta\), the size of angle \(P\hat{R}Q\).`, [
          m`\[\cos\theta = \dfrac{275^2 + 190^2 - 312^2}{2(275)(190)}\]`,
          m`\[\theta = 82.1^{\circ}\]`,
        ], "82.1°", "Marks: (M1) cosine rule with 312 opposite theta, (A1) correct substitution, (A1) 82.1."),
        part("b", 2, m`Find the area enclosed by the three islands.`, [
          m`\[A = \tfrac12(275)(190)\sin 82.09^{\circ} = 25\,876\]`,
          m`\[A \approx 25\,900\ \text{km}^2\]`,
        ], "25 900 km²", "Marks: (M1) half ab sin C, (A1) 25 900 (3 s.f.)."),
      ],
    },
    {
      n: 7, section: "B", ref: "14 marks",
      instruction: "Give answers correct to three significant figures unless told otherwise.",
      figure: { src: "/review/end-semester-2-q7.svg", alt: "Right pyramid ABCDN with square base of side 6 cm and angle NPM of 58 degrees", width: 420, height: 270 },
      ctx: [
        m`A decorative candle is a solid right pyramid \(ABCDN\) with a square base of side \(6\ \text{cm}\). \(N\) is vertically above \(M\), the centre of the base. \(P\) is the midpoint of \([AD]\) and \(N\hat{P}M = 58^{\circ}\).`,
        m`The wax is melted down to make identical spheres, each of radius \(1.1\ \text{cm}\).`,
      ],
      parts: [
        part("a.i", 1, m`Write down the length of \([MP]\).`, [m`\(M\) is the centre of the square, so \(MP\) is half the side.`, m`\[MP = 3\ \text{cm}\]`], "3 cm", "Marks: (A1) 3."),
        part("a.ii", 2, m`Find the length of \([NP]\).`, [m`Triangle \(NMP\) is right-angled at \(M\).`, m`\[\cos 58^{\circ} = \dfrac{3}{NP} \Rightarrow NP = 5.66\ \text{cm}\]`], "5.66 cm", "Marks: (M1) cos 58 = MP/NP, (A1) 5.66."),
        part("a.iii", 1, m`Calculate the area of triangle \(NAD\).`, [m`\([NP]\) is perpendicular to \([AD]\).`, m`\[\tfrac12(6)(5.661) = 17.0\ \text{cm}^2\]`], "17.0 cm²", "Marks: (A1) 17.0."),
        part("b", 2, m`Calculate the total surface area of the pyramid.`, [m`Base plus four congruent triangles.`, m`\[6^2 + 4(16.98) = 36 + 67.93 = 104\ \text{cm}^2\]`], "104 cm²", "Marks: (M1) base plus 4 triangles, (A1) 104."),
        part("c.i", 2, m`Find the length of \([MN]\).`, [m`\[\tan 58^{\circ} = \dfrac{MN}{3} \Rightarrow MN = 4.80\ \text{cm}\]`], "4.80 cm", "Marks: (M1) tan 58 = MN/MP, (A1) 4.80."),
        part("c.ii", 2, m`Hence calculate the volume of the pyramid.`, [m`\[V = \tfrac13(6^2)(4.801) = 57.6\ \text{cm}^3\]`], "57.6 cm³", "Marks: (M1) one third base area times height, (A1) 57.6."),
        part("d", 4, m`Calculate the maximum number of spheres that can be made from the melted wax.`, [
          m`Volume of one sphere: \[\tfrac43\pi(1.1)^3 = 5.575\ \text{cm}^3\]`,
          m`\[\dfrac{57.61}{5.575} = 10.3\]`,
          m`Only whole spheres can be made, so round down.`,
        ], "10 spheres", "Marks: (M1) 4/3 pi r^3, (A1) 5.58, (M1) divide volumes, (A1) 10. Rounding up to 11 is not possible."),
      ],
    },
    {
      n: 8, section: "B", ref: "17 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures unless told otherwise.",
      figure: { src: "/review/end-semester-2-q8.svg", alt: "Quadrilateral garden PQRS with path QS, and a proposed design with circular arc QTS centred at P", width: 640, height: 262 },
      ctx: [
        m`A school garden is bounded by a fence in the shape of quadrilateral \(PQRS\). A straight path crosses the garden from \(Q\) to \(S\). \(PQ = 60\ \text{m}\), \(PS = 60\ \text{m}\), \(QR = 34\ \text{m}\), \(R\hat{Q}S = 52^{\circ}\) and \(Q\hat{R}S = 105^{\circ}\).`,
      ],
      parts: [
        part("a.i", 1, m`Write down the size of angle \(Q\hat{S}R\).`, [m`\[180 - 105 - 52 = 23^{\circ}\]`], "23°", "Marks: (A1) 23."),
        part("a.ii", 3, m`Hence use triangle \(QRS\) to find the length of the path \(QS\).`, [m`\[\dfrac{QS}{\sin 105^{\circ}} = \dfrac{34}{\sin 23^{\circ}}\]`, m`\[QS = 84.1\ \text{m}\]`], "84.1 m", "Marks: (M1) sine rule, (A1) correct substitution, (A1) 84.1."),
        part("b", 3, m`Calculate the size of angle \(Q\hat{P}S\), correct to five significant figures.`, [
          m`\[\cos Q\hat{P}S = \dfrac{60^2 + 60^2 - 84.051^2}{2(60)(60)}\]`,
          m`\[Q\hat{P}S = 88.923^{\circ}\]`,
        ], "88.923°", "Marks: (M1) cosine rule in PQS, (A1) correct substitution, (A1) 88.923. Use the unrounded QS for five significant figures."),
        part("c", 3, m`The size of angle \(Q\hat{P}S\) rounds to \(89^{\circ}\), correct to the nearest degree. Use \(Q\hat{P}S = 89^{\circ}\) for the rest of this question. Find the area bounded by the path \(QS\) and the fences \(PQ\) and \(PS\).`, [m`\[A = \tfrac12(60)(60)\sin 89^{\circ} = 1800\ \text{m}^2\]`], "1800 m²", "Marks: (M1) half ab sin C, (A1) correct substitution, (A1) 1800."),
        part("d", 1, m`The school proposes replacing fences \(QR\) and \(RS\) by a circular arc \(QTS\) with centre \(P\). Write down the distance from \(P\) to \(T\).`, [m`\(T\) lies on the arc, so \(PT\) is the radius.`], "60 m", "Marks: (A1) 60."),
        part("e", 3, m`Find the perimeter of the proposed garden \(PQTS\).`, [
          m`Arc \(QTS = 60 \times 89 \times \dfrac{\pi}{180} = 93.2\ \text{m}\).`,
          m`\[P = 60 + 60 + 93.2 = 213\ \text{m}\]`,
        ], "213 m", "Marks: (M1) arc length r theta, (A1) 93.2, (A1) 213."),
        part("f", 3, m`Find the area of the shaded region in the proposed garden.`, [
          m`The shaded region lies between the arc and the chord \(QS\): sector minus triangle.`,
          m`Sector: \(\tfrac12(60)^2\left(89 \times \dfrac{\pi}{180}\right) = 2796.0\).`,
          m`\[2796.0 - 1799.7 = 996\ \text{m}^2\]`,
        ], "996 m²", "Marks: (M1) sector area, (M1) subtract triangle PQS, (A1) 996. Accept 997 from rounded intermediate values."),
      ],
    },
  ],
};

export default paper;
