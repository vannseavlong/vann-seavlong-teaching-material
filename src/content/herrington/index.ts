// Herrington International School (Phnom Penh, Cambridge pathway). Grade 9 follows Cambridge IGCSE Mathematics (0580),
// textbook: Cambridge IGCSE Mathematics Core and Extended Coursebook, 3rd edition (Morrison & Hamshaw, CUP).
// Add units to the course and resources below as materials are written.
import type { ContentPack } from "@/lib/catalog/types";

export const HERRINGTON = "herrington";

const herrington: ContentPack = {
  curricula: [
    {
      id: HERRINGTON,
      name: "Herrington International School",
      shortName: "Herrington",
      description: "Cambridge IGCSE Mathematics (0580), Core and Extended, for Grade 9.",
      order: 3,
    },
  ],
  levels: [{ id: "herrington-grade-9", curriculumId: HERRINGTON, name: "Grade 9", order: 9 }],
  courses: [
    {
      id: "herrington-g9-igcse-math",
      curriculumId: HERRINGTON,
      subjectId: "mathematics",
      levelIds: ["herrington-grade-9"],
      title: "Grade 9 Cambridge IGCSE Mathematics",
      shortTitle: "G9 IGCSE Maths",
      description: "Cambridge IGCSE Mathematics (0580) Core and Extended, following the Morrison & Hamshaw coursebook (3rd edition).",
      href: "/courses/herrington-g9-igcse-math",
      tracks: [
        { id: "core", label: "Core" },
        { id: "extended", label: "Extended" },
      ],
      units: [],
      status: "available",
    },
  ],
  resources: [],
};

export default herrington;
