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
];

export const getLab = (slug: string) => labs.find((l) => l.slug === slug);

export const labHref = (l: Lab) => l.externalHref ?? `/labs/${l.slug}`;
