// Simulation Lab entries. Add a lab: append an entry here and register its component
// in src/components/labs/registry.tsx under the same slug. A lab with `externalHref`
// opens that page instead of /labs/<slug> and needs no component.

export type LabLink = { label: string; href: string };

export type Lab = {
  slug: string;
  title: string;
  /** One line shown on cards */
  summary: string;
  /** Subject id from src/content/subjects.ts */
  subjectId: string;
  /** Course ids from the catalog this lab supports */
  courseIds: string[];
  /** Short tags shown on cards, e.g. "AA Unit 1" */
  tags: string[];
  /** Points students should check while using the lab */
  notice: string[];
  /** Lessons or worksheets the lab supports */
  links: LabLink[];
  /** Opens this page instead of /labs/<slug> */
  externalHref?: string;
  addedOn: string;
};

export const labs: Lab[] = [
  {
    slug: "quadratic",
    title: "Quadratic graph explorer",
    summary: "Change a, b and c (or a, h and k) and watch the vertex, axis of symmetry, roots and discriminant update.",
    subjectId: "mathematics",
    courseIds: ["ib-dp-math-aa", "ib-dp-math-ai"],
    tags: ["AA Unit 1", "AI Unit 2"],
    notice: [
      "When a is negative the parabola opens downwards and the vertex is a maximum.",
      "Changing h moves the graph left or right; changing k moves it up or down. The shape stays the same.",
      "The discriminant b² − 4ac decides the number of x-intercepts: positive gives 2, zero gives 1, negative gives none.",
      "The axis of symmetry x = −b / 2a always passes through the vertex, halfway between the two roots.",
      "The y-intercept is always c, the value of y when x = 0.",
    ],
    links: [
      { label: "AA Unit 1: Quadratic equations", href: "/aa/unit-1/lesson#quadratics" },
      { label: "AI Unit 2: Quadratic model", href: "/ai/unit-2/lesson#quadratic" },
    ],
    addedOn: "2026-12-08",
  },
  {
    slug: "unit-circle",
    title: "Unit circle and trig graphs",
    summary: "Turn the angle and see sin θ and cos θ on the unit circle and on their graphs at the same time, with exact values.",
    subjectId: "mathematics",
    courseIds: ["ib-dp-math-aa", "ib-dp-math-ai"],
    tags: ["AA Unit 3", "AI Unit 3"],
    notice: [
      "The point on the circle is (cos θ, sin θ): cos θ is the horizontal distance, sin θ the vertical one.",
      "sin θ is positive in quadrants 1 and 2, cos θ in quadrants 1 and 4, tan θ in quadrants 1 and 3.",
      "sin(180° − θ) = sin θ: try 30° and 150°.",
      "tan θ = sin θ / cos θ, so it is undefined at 90° and 270° where cos θ = 0.",
      "Both graphs repeat every 360° (2π) and stay between −1 and 1.",
    ],
    links: [
      { label: "AA Unit 3: Trig ratios and unit circle", href: "/aa/unit-3/lesson#trig-ratios" },
      { label: "AA Unit 3: Trig graphs", href: "/aa/unit-3/lesson#trig-graphs" },
      { label: "AI Unit 3: Trigonometry", href: "/ai/unit-3/lesson#trigonometry" },
    ],
    addedOn: "2026-12-08",
  },
  {
    slug: "motion",
    title: "Motion graphs",
    summary: "Set the starting velocity and acceleration, then watch the object move and its displacement, velocity and acceleration graphs build up.",
    subjectId: "physics",
    courseIds: ["others-g10-physics"],
    tags: ["Grade 10 Physics", "Kinematics"],
    notice: [
      "With constant acceleration the v-t graph is a straight line and the s-t graph is a curve (a parabola).",
      "The gradient of the s-t graph at any moment is the velocity at that moment.",
      "The area under the v-t graph from 0 to t is the displacement. Area below the t-axis counts as negative.",
      "When the starting velocity and the acceleration have opposite signs, the object slows down, stops (v = 0) and turns back: look for the top or bottom of the s-t curve.",
      "The gradient of the v-t graph is the acceleration, shown as a flat line on the a-t graph.",
    ],
    links: [{ label: "Grade 10 Physics: Motion worksheet", href: "/worksheets/physics-motion" }],
    addedOn: "2026-12-08",
  },
  {
    slug: "divide-it",
    title: "Divide it: division game",
    summary: "Deal sweets onto plates, then solve long division one step at a time: Divide, Multiply, Subtract, Bring down. Ten levels with stars, up to 5-digit numbers divided by 2-digit numbers.",
    subjectId: "mathematics",
    courseIds: ["aia-g6-math"],
    tags: ["Grade 6", "Division"],
    notice: [
      "Sharing equally: every plate gets one each round. Stop when there are fewer sweets left than plates.",
      "The sweets left in the pile are the remainder. The remainder is always smaller than the number you divide by.",
      "Long division repeats four steps: Divide, Multiply, Subtract, Bring down. Only the lit step is active.",
      "If the number is too small to divide, write 0 in the answer and still bring down the next digit.",
      "Dividing by a 2-digit number: use the times ladder (0× to 9× the divisor). Pick the biggest row that is not more than the number.",
      "Check every answer: answer × divisor + remainder = the starting number.",
    ],
    links: [{ label: "Grade 6 Mathematics", href: "/courses/aia-g6-math" }],
    externalHref: "/games/divide-it.html",
    addedOn: "2026-12-17",
  },
];

export const getLab = (slug: string) => labs.find((l) => l.slug === slug);

export const labHref = (l: Lab) => l.externalHref ?? `/labs/${l.slug}`;
