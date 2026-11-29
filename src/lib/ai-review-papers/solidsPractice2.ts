import type { AiReviewPaper } from "./types";
import { part } from "./build";

const m = String.raw;

// Session 36: 3D solids practice (AI Unit 3, volume and surface area of prisms, pyramids, cylinders,
// cones, spheres and composite solids, plus angles in 3D). 70 marks.
const paper: AiReviewPaper = {
  slug: "solids-practice-2",
  session: 36,
  topic: "3D Solids Practice",
  title: "3D Solids Practice Paper",
  subtitle: "Summative Revision, Session 36 (70 marks)",
  minutes: 80,
  lessonAnchor: "solids-3d",
  lessonHref: "/ai/unit-3/lesson",
  source: m`Original practice questions written for this course. Formulas from the IB AI SL booklet: cone, sphere, pyramid, cylinder.`,
  questions: [
    {
      n: 1, section: "A", ref: "10 marks",
      instruction: "Give answers correct to three significant figures.",
      figure: { src: "/review/solids-2-q1.svg", alt: "Ice cream: cone of radius 3.5 cm and vertical height 9 cm with a hemisphere of radius 3.5 cm on top", width: 580, height: 340 },
      ctx: [m`An ice-cream cone has a base radius of \(3.5\ \text{cm}\) and a vertical height of \(9\ \text{cm}\). A hemisphere of ice cream with radius \(3.5\ \text{cm}\) sits exactly on top of the cone.`],
      parts: [
        part("a", 2, m`Calculate the volume of the cone.`, [m`\[V = \tfrac13\pi r^2 h = \tfrac13\pi(3.5)^2(9) = 115\ \text{cm}^3\]`], "115 cm³", "Marks: (M1) one third pi r squared h, (A1) 115."),
        part("b", 2, m`Calculate the volume of the hemisphere.`, [m`\[V = \tfrac12\left(\tfrac43\pi r^3\right) = \tfrac23\pi(3.5)^3 = 89.8\ \text{cm}^3\]`], "89.8 cm³", "Marks: (M1) half of 4/3 pi r cubed, (A1) 89.8."),
        part("c", 1, m`Find the total volume of the ice cream and cone together.`, [m`\[115.45 + 89.80 = 205\ \text{cm}^3\]`], "205 cm³", "Marks: (A1) 205."),
        part("d", 2, m`Find the slant height of the cone.`, [m`\[l = \sqrt{3.5^2 + 9^2} = 9.66\ \text{cm}\]`], "9.66 cm", "Marks: (M1) Pythagoras, (A1) 9.66."),
        part("e", 3, m`Find the area of the outer surface of the whole shape: the curved surface of the cone and the curved surface of the hemisphere.`, [
          m`Cone: \(\pi r l = \pi(3.5)(9.657) = 106.2\).`,
          m`Hemisphere: \(\tfrac12(4\pi r^2) = 2\pi(3.5)^2 = 76.97\).`,
          m`\[106.2 + 77.0 = 183\ \text{cm}^2\]`,
        ], "183 cm²", "Marks: (A1) 106.2, (A1) 77.0, (A1) 183."),
      ],
    },
    {
      n: 2, section: "A", ref: "9 marks",
      instruction: "Give answers correct to three significant figures unless told otherwise.",
      figure: { src: "/review/solids-2-q2.svg", alt: "Triangular prism tent with isosceles triangle ends of base 2.4 m and height 1.5 m, length 3.2 m", width: 580, height: 280 },
      ctx: [m`A tent is a triangular prism. Each end is an isosceles triangle with base \(2.4\ \text{m}\) and height \(1.5\ \text{m}\). The tent is \(3.2\ \text{m}\) long. The two sloping sides and the two triangular ends are made of fabric. The floor is a separate groundsheet.`],
      parts: [
        part("a", 2, m`Calculate the volume of air inside the tent.`, [m`\[V = \tfrac12(2.4)(1.5) \times 3.2 = 5.76\ \text{m}^3\]`], "5.76 m³", "Marks: (M1) triangle area times length, (A1) 5.76."),
        part("b", 2, m`Find the length of one sloping edge of the end triangle.`, [m`\[l = \sqrt{1.2^2 + 1.5^2} = 1.92\ \text{m}\]`], "1.92 m", "Marks: (M1) Pythagoras with half the base 1.2, (A1) 1.92."),
        part("c", 3, m`Find the area of fabric needed.`, [
          m`Two sloping sides: \(2 \times 1.921 \times 3.2 = 12.29\).`,
          m`Two triangular ends: \(2 \times 1.8 = 3.6\).`,
          m`\[12.29 + 3.6 = 15.9\ \text{m}^2\]`,
        ], "15.9 m²", "Marks: (A1) 12.29, (A1) 3.6, (A1) 15.9. No marks for including the floor."),
        part("d", 2, m`The fabric costs \(\$8.50\) per square metre. Find the cost of the fabric, to the nearest cent.`, [m`\[15.894 \times 8.50 = \$135.10\]`], "$135.10", "Marks: (M1) area times 8.50, (A1) 135.10. Using 15.9 gives 135.15, accept."),
      ],
    },
    {
      n: 3, section: "B", ref: "10 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures.",
      figure: { src: "/review/solids-2-q3.svg", alt: "Cuboid ABCDEFGH with AB 8 m, BC 6 m and height 3 m, with diagonals AC and AG", width: 580, height: 300 },
      ctx: [m`A room is a cuboid \(ABCDEFGH\) with \(AB = 8\ \text{m}\), \(BC = 6\ \text{m}\) and height \(AE = 3\ \text{m}\). A cable runs in a straight line from corner \(A\) to the opposite corner \(G\).`],
      parts: [
        part("a", 2, m`Find the length of the floor diagonal \(AC\).`, [m`\[AC = \sqrt{8^2 + 6^2} = 10\ \text{m}\]`], "10 m", "Marks: (M1) Pythagoras in the floor, (A1) 10."),
        part("b", 2, m`Find the length of the cable \(AG\).`, [m`Triangle \(ACG\) is right-angled at \(C\).`, m`\[AG = \sqrt{10^2 + 3^2} = 10.4\ \text{m}\]`], "10.4 m", "Marks: (M1) Pythagoras in ACG, (A1) 10.4."),
        part("c", 3, m`Find the angle between the cable \(AG\) and the floor.`, [m`The angle is \(G\hat{A}C\).`, m`\[\tan G\hat{A}C = \dfrac{3}{10} \Rightarrow G\hat{A}C = 16.7^{\circ}\]`], "16.7°", "Marks: (M1) identify angle GAC, (M1) tan = 3/10, (A1) 16.7."),
        part("d", 3, m`Find the angle between the cable \(AG\) and the edge \(AB\).`, [m`\(AG\) has components \(8,\ 6,\ 3\) along \(AB\), \(AD\), \(AE\), so the angle with \(AB\) is found from the projection on \(AB\).`, m`\[\cos\theta = \dfrac{8}{\sqrt{109}} = 0.7663 \Rightarrow \theta = 40.0^{\circ}\]`], "40.0°", "Marks: (M1) cos = 8/AG, (A1) correct substitution, (A1) 40.0. Triangle ABG is right-angled at B, since AB is perpendicular to BG."),
      ],
    },
    {
      n: 4, section: "A", ref: "11 marks",
      instruction: "Give answers correct to three significant figures unless told otherwise.",
      figure: { src: "/review/solids-2-q4.svg", alt: "Cylindrical water tank of radius 0.8 m and height 2 m filled to a depth of 1.5 m", width: 580, height: 300 },
      ctx: [m`A water tank is a cylinder of radius \(0.8\ \text{m}\) and height \(2\ \text{m}\). It currently holds water to a depth of \(1.5\ \text{m}\). \(1\ \text{m}^3 = 1000\) litres.`],
      parts: [
        part("a", 2, m`Calculate the capacity of the full tank, in litres.`, [m`\[V = \pi(0.8)^2(2) = 4.021\ \text{m}^3\]`, m`\[4.021 \times 1000 = 4020\ \text{litres}\]`], "4020 litres", "Marks: (M1) pi r squared h, (A1) 4020."),
        part("b", 2, m`Calculate the volume of water in the tank now, in litres.`, [m`\[V = \pi(0.8)^2(1.5) = 3.016\ \text{m}^3 = 3020\ \text{litres}\]`], "3020 litres", "Marks: (M1) height 1.5, (A1) 3020."),
        part("c", 3, m`A pump adds water at \(25\) litres per minute. Find the time to fill the tank completely, in minutes.`, [m`Space left: \(4021.2 - 3015.9 = 1005.3\ \text{litres}\).`, m`\[\dfrac{1005.3}{25} = 40.2\ \text{minutes}\]`], "40.2 minutes", "Marks: (M1) difference of volumes, (M1) divide by 25, (A1) 40.2."),
        part("d", 2, m`The curved outer surface of the tank is to be painted. Find its area.`, [m`\[2\pi r h = 2\pi(0.8)(2) = 10.1\ \text{m}^2\]`], "10.1 m²", "Marks: (M1) 2 pi r h, (A1) 10.1."),
        part("e", 2, m`One litre of paint covers \(8\ \text{m}^2\) and is sold only in whole litres at \(\$12\) per litre. Find the cost of the paint.`, [m`\[\dfrac{10.05}{8} = 1.26 \Rightarrow 2\ \text{litres}\]`, m`\[2 \times 12 = \$24\]`], "$24", "Marks: (M1) 1.26 litres rounded up to 2, (A1) 24."),
      ],
    },
    {
      n: 5, section: "B", ref: "10 marks",
      instruction: "Set the GDC to degree mode. Give answers correct to three significant figures.",
      figure: { src: "/review/solids-2-q5.svg", alt: "Right pyramid VABCD with rectangular base 10 cm by 6 cm and vertical height 8 cm", width: 580, height: 300 },
      ctx: [m`A right pyramid \(VABCD\) has a rectangular base \(ABCD\) with \(AB = 10\ \text{cm}\) and \(BC = 6\ \text{cm}\). The vertex \(V\) is vertically above the centre \(M\) of the base, and \(VM = 8\ \text{cm}\).`],
      parts: [
        part("a", 2, m`Find the length of the diagonal \(AC\).`, [m`\[AC = \sqrt{10^2 + 6^2} = 11.7\ \text{cm}\]`], "11.7 cm", "Marks: (M1) Pythagoras, (A1) 11.7."),
        part("b", 3, m`Find the length of the edge \(VA\).`, [m`\(M\) is the midpoint of \(AC\), so \(AM = 5.831\).`, m`\[VA = \sqrt{8^2 + 5.831^2} = 9.90\ \text{cm}\]`], "9.90 cm", "Marks: (A1) AM = 5.83, (M1) Pythagoras in VMA, (A1) 9.90."),
        part("c", 3, m`Find the angle between the edge \(VA\) and the base.`, [m`The angle is \(V\hat{A}M\).`, m`\[\tan V\hat{A}M = \dfrac{8}{5.831} \Rightarrow V\hat{A}M = 53.9^{\circ}\]`], "53.9°", "Marks: (M1) identify VAM, (M1) tan = 8/5.83, (A1) 53.9."),
        part("d", 2, m`Calculate the volume of the pyramid.`, [m`\[V = \tfrac13(10 \times 6)(8) = 160\ \text{cm}^3\]`], "160 cm³", "Marks: (M1) one third base area times height, (A1) 160."),
      ],
    },
    {
      n: 6, section: "A", ref: "10 marks",
      instruction: "Give answers correct to three significant figures.",
      figure: { src: "/review/solids-2-q6.svg", alt: "Cross-section of a hemispherical bowl with outer radius 12 cm and inner radius 11 cm", width: 580, height: 290 },
      ctx: [m`A bowl is made of metal in the shape of a hemisphere. Its outer radius is \(12\ \text{cm}\) and its inner radius is \(11\ \text{cm}\). The metal has density \(2.7\ \text{g/cm}^3\).`],
      parts: [
        part("a", 2, m`Calculate the volume enclosed by the outer surface.`, [m`\[V = \tfrac23\pi(12)^3 = 3620\ \text{cm}^3\]`], "3620 cm³", "Marks: (M1) 2/3 pi r cubed, (A1) 3620."),
        part("b", 2, m`Calculate the volume enclosed by the inner surface.`, [m`\[V = \tfrac23\pi(11)^3 = 2790\ \text{cm}^3\]`], "2790 cm³", "Marks: (M1) 2/3 pi r cubed with 11, (A1) 2790."),
        part("c", 1, m`Find the volume of metal in the bowl.`, [m`\[3619.1 - 2787.6 = 831\ \text{cm}^3\]`], "831 cm³", "Marks: (A1) 831."),
        part("d", 2, m`Find the mass of the bowl, in kilograms.`, [m`\[831.5 \times 2.7 = 2245\ \text{g} = 2.25\ \text{kg}\]`], "2.25 kg", "Marks: (M1) volume times density, (A1) 2.25."),
        part("e", 2, m`The bowl is used to hold \(250\ \text{ml}\) cups of water, poured in until it is full. Find the greatest whole number of cups it can hold. (\(1\ \text{ml} = 1\ \text{cm}^3\))`, [m`\[\dfrac{2787.6}{250} = 11.15\]`, m`Only whole cups are counted, so round down.`], "11 cups", "Marks: (M1) inner volume divided by 250, (A1) 11."),
        part("f", 1, m`Find the area of the curved outer surface of the bowl.`, [m`\[2\pi(12)^2 = 905\ \text{cm}^2\]`], "905 cm²", "Marks: (A1) 905."),
      ],
    },
    {
      n: 7, section: "A", ref: "10 marks",
      instruction: "Give answers correct to three significant figures.",
      figure: { src: "/review/solids-2-q7.svg", alt: "Cube of side 10 cm with a cylindrical hole of diameter 4 cm drilled right through one pair of opposite faces", width: 580, height: 320 },
      ctx: [m`A solid wooden cube has side length \(10\ \text{cm}\). A cylindrical hole of diameter \(4\ \text{cm}\) is drilled straight through the cube, from the centre of one face to the centre of the opposite face. The wood has density \(0.9\ \text{g/cm}^3\).`],
      parts: [
        part("a", 2, m`Calculate the volume of the cylindrical hole.`, [m`\[V = \pi(2)^2(10) = 126\ \text{cm}^3\]`], "126 cm³", "Marks: (M1) pi r squared h with r = 2, (A1) 126."),
        part("b", 2, m`Find the volume of wood that remains.`, [m`\[1000 - 125.66 = 874\ \text{cm}^3\]`], "874 cm³", "Marks: (M1) subtract from 10^3, (A1) 874."),
        part("c", 3, m`Find the total surface area of the remaining solid, including the inside of the hole.`, [
          m`Cube surface: \(6 \times 100 = 600\).`,
          m`Remove two circles: \(2 \times \pi(2)^2 = 25.13\).`,
          m`Add the inside of the hole: \(2\pi(2)(10) = 125.66\).`,
          m`\[600 - 25.13 + 125.66 = 701\ \text{cm}^2\]`,
        ], "701 cm²", "Marks: (A1) 600 minus the two circles, (A1) curved hole 125.7, (A1) 701."),
        part("d", 1, m`Find the mass of the remaining wood, in grams.`, [m`\[874.3 \times 0.9 = 787\ \text{g}\]`], "787 g", "Marks: (A1) 787."),
        part("e", 2, m`Find the percentage of the cube's volume that was removed.`, [m`\[\dfrac{125.66}{1000} \times 100 = 12.6\%\]`], "12.6%", "Marks: (M1) removed volume divided by 1000, (A1) 12.6."),
      ],
    },
  ],
};

export default paper;
