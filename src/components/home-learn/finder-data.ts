// Serialisable course data for CourseFinder, built on the server from the catalog.
import { curricula, levelsFor, listCourses, listResources, subjects } from "@/lib/catalog";

export type FinderCourse = {
  id: string;
  title: string;
  description: string;
  href: string;
  subjectId: string;
  /** Level ids; "any" when the course has none */
  levelIds: string[];
  units: number;
  unitLabel: string;
  materials: number;
  soon: boolean;
};

export type FinderCurriculum = {
  id: string;
  name: string;
  description: string;
  levels: { id: string; name: string }[];
  courses: FinderCourse[];
};

export type FinderData = { curricula: FinderCurriculum[]; subjects: { id: string; name: string }[] };

export function finderData(): FinderData {
  return {
    subjects: subjects.map((s) => ({ id: s.id, name: s.name })),
    curricula: curricula.map((cur) => {
      const courses: FinderCourse[] = listCourses({ curriculum: cur.id }).map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        href: c.href,
        subjectId: c.subjectId,
        levelIds: c.levelIds.length > 0 ? c.levelIds : ["any"],
        units: c.units.length,
        unitLabel: (c.unitLabel ?? "Unit").toLowerCase(),
        materials: listResources({ courseId: c.id }).filter((r) => r.status === "available").length,
        soon: c.status === "coming-soon",
      }));
      const levels = [
        ...levelsFor(cur.id).map((l) => ({ id: l.id, name: l.name })),
        { id: "any", name: "Any grade" },
      ].filter((l) => courses.some((c) => c.levelIds.includes(l.id)));
      return { id: cur.id, name: cur.name, description: cur.description, levels, courses };
    }),
  };
}
