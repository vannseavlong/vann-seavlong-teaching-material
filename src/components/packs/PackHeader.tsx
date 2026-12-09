import type { ReactNode } from "react";
import Link from "next/link";
import type { Pack } from "@/lib/packs/types";
import { hasGames, lessonPart, packHref, PART_ALL, PART_GAMES, PART_QUIZ } from "@/lib/packs";
import { IGCSE_COURSE_HREF } from "@/content/herrington";
import { cn } from "@/lib/utils";

const LESSON_SECTIONS: [string, string][] = [
  ["ideas", "Key ideas"],
  ["examples", "Examples"],
  ["practice", "Practice"],
  ["games", "Games"],
  ["challenge", "Challenge"],
  ["repeat", "Repeat"],
  ["homework", "Homework"],
];

/** Breadcrumb, pack part switcher and (on a lesson) section links. Never printed. */
export default function PackHeader({ pack, current, children }: { pack: Pack; current: string | null; children?: ReactNode }) {
  const base = packHref(pack.id);
  const parts: [string | null, string][] = [
    [null, "Contents"],
    ...pack.lessons.map((l): [string, string] => [lessonPart(l.n), `${l.day.slice(0, 3)} · Lesson ${l.n}`]),
    ...(hasGames(pack) ? [[PART_GAMES, "Games"] as [string, string]] : []),
    [PART_QUIZ, "Quiz"],
    [PART_ALL, "Whole pack"],
  ];
  const isLesson = current?.startsWith("lesson-");
  const lesson = pack.lessons.find((l) => lessonPart(l.n) === current);
  const sections = LESSON_SECTIONS.filter(([id]) => id !== "games" || (lesson?.games?.length ?? 0) > 0);
  return (
    <div className="print:hidden border-b border-line bg-white px-6 pt-24 pb-4">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-3">
        <nav className="text-sm text-ink-muted">
          <Link href={IGCSE_COURSE_HREF} className="hover:underline">
            Grade 9 Cambridge IGCSE Mathematics
          </Link>{" "}
          ›{" "}
          <Link href="/igcse/packs" className="hover:underline">
            Weekly packs
          </Link>{" "}
          › <span className="text-ink">{pack.week}</span>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-bold text-ink">
            {pack.tier === "foundation" ? "Foundation Pack" : "Student Pack"}: {pack.title}
          </h1>
          {children}
        </div>
        <nav aria-label="Pack parts" className="flex flex-wrap gap-2 text-sm">
          {parts.map(([p, label]) => (
            <Link
              key={label}
              href={p ? `${base}/${p}` : base}
              aria-current={p === current ? "page" : undefined}
              className={cn(
                "rounded-full border px-3 py-1",
                p === current ? "border-accent bg-accent text-white" : "border-line text-ink-muted hover:text-ink"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        {isLesson && (
          <nav aria-label="Sections in this lesson" className="a4-hide flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-aa-primary hover:underline">
                {label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
