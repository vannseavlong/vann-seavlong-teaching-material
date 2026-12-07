// Herrington International School (Phnom Penh, Cambridge pathway). Grade 9 follows IGCSE Mathematics.
// Add units to the course and resources below as materials are written.
import type { ContentPack } from "@/lib/catalog/types";

export const HERRINGTON = "herrington";

const herrington: ContentPack = {
  curricula: [
    {
      id: HERRINGTON,
      name: "Herrington International School",
      shortName: "Herrington",
      description: "Cambridge pathway: IGCSE Mathematics for Grade 9.",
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
      title: "Grade 9 IGCSE Mathematics",
      shortTitle: "G9 IGCSE Maths",
      description: "Lessons and practice following the IGCSE Mathematics textbook used at Herrington International School.",
      href: "/courses/herrington-g9-igcse-math",
      units: [],
      status: "available",
    },
  ],
  resources: [],
};

export default herrington;
