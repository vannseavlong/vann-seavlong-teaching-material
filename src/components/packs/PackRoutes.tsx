// Shared page bodies for the weekly pack routes. Each course has thin route files
// (src/app/igcse/packs, src/app/aia/packs) that pass their course key here.
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPack,
  hasGames,
  lessonPart,
  packCourse,
  packHref,
  packKind,
  packParts,
  packQuestionCount,
  packsFor,
  PACK_COURSES,
  PART_ALL,
  PART_GAMES,
  PART_QUIZ,
  PART_WARMUP,
  type Pack,
  type PackCourseKey,
} from "@/lib/packs";
import { CoverView, GamesView, LessonView, PackPrintStyle, QuizView, WarmupView } from "./PackViews";
import PackToolbar from "./PackToolbar";
import PackHeader from "./PackHeader";

type WeekParams = { params: Promise<{ week: string }> };
type PartParams = { params: Promise<{ week: string; part: string }> };

const scope = (p: Pack) =>
  p.course === "aia-g6" ? `Module ${p.chapters.join(" and ")}` : `Chapters ${p.chapters.join(" and ")}`;

/* ---------------------------------------------------------------- Pack list */

export function packsIndexMetadata(course: PackCourseKey): Metadata {
  const c = PACK_COURSES[course];
  return {
    title: `Weekly Student Packs | ${c.courseTitle}`,
    description: `Weekly ${c.courseTitle} packs: key ideas, worked examples, practice sets with answer checks, games, challenges, repeat practice, homework and a Friday quiz.`,
  };
}

export function PacksIndex({ course }: { course: PackCourseKey }) {
  const c = PACK_COURSES[course];
  return (
    <div className="mx-auto max-w-[1000px] px-6 pt-28 pb-16">
      <nav className="mb-4 text-sm text-ink-muted">
        <Link href={c.courseHref} className="hover:underline">
          {c.courseTitle}
        </Link>{" "}
        › Weekly packs
      </nav>
      <h1 className="mb-6 text-3xl font-extrabold text-ink">Weekly Student Packs</h1>
      <ul className="divide-y divide-line rounded-xl border border-line bg-white">
        {packsFor(course).map((p) => (
          <li key={p.id}>
            <Link href={packHref(p.id)} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4 hover:bg-surface-alt">
              <span className="font-semibold text-ink">
                {packKind(p)}: {p.title}
              </span>
              <span className="text-sm text-ink-muted">
                {p.week} · {scope(p)} · {p.lessons.length} lessons, {packQuestionCount(p)} practice questions
                {hasGames(p) ? " and games" : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------- Cover */

export const coverParams = (course: PackCourseKey) => packsFor(course).map((p) => ({ week: p.id }));

export async function coverMetadata(course: PackCourseKey, { params }: WeekParams): Promise<Metadata> {
  const { week } = await params;
  const p = getPack(week, course);
  if (!p) return { title: "Pack Not Found" };
  return {
    title: `${p.title} | ${packKind(p)} ${p.week} | ${packCourse(p).courseTitle}`,
    description: `${p.tier === "foundation" ? "Foundation booster. " : `${scope(p)}: `}${p.lessons.map((l) => l.title).join("; ")}. Practice sets${hasGames(p) ? ", games" : ""}, challenges, homework and a Friday quiz. Printable on A4.`,
  };
}

export async function PackCover({ course, params }: WeekParams & { course: PackCourseKey }) {
  const { week } = await params;
  const pack = getPack(week, course);
  if (!pack) notFound();
  return (
    <div className="pk-wrap">
      <PackPrintStyle pack={pack} />
      <PackHeader pack={pack} current={null}>
        <PackToolbar
          links={[
            { href: `${packHref(pack.id)}/${PART_ALL}`, label: "View whole pack" },
            ...(hasGames(pack) ? [{ href: `${packHref(pack.id)}/${PART_GAMES}`, label: "Play the games" }] : []),
            ...(pack.pdf ? [{ href: pack.pdf, label: "Download PDF" }] : []),
          ]}
        />
      </PackHeader>
      <div className="pk-sheet">
        <div className="pk">
          <CoverView pack={pack} />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Parts */

export const partParams = (course: PackCourseKey) =>
  packsFor(course).flatMap((p) => packParts(p).map((part) => ({ week: p.id, part })));

function partTitle(part: string, lessons: { n: number; title: string }[]) {
  if (part === PART_ALL) return "Whole pack";
  if (part === PART_QUIZ) return "Weekly quiz";
  if (part === PART_WARMUP) return "Warm-up check";
  if (part === PART_GAMES) return "Games: code breakers and more";
  const L = lessons.find((l) => lessonPart(l.n) === part);
  return L ? `Lesson ${L.n}: ${L.title}` : null;
}

export async function partMetadata(course: PackCourseKey, { params }: PartParams): Promise<Metadata> {
  const { week, part } = await params;
  const p = getPack(week, course);
  const t = p && partTitle(part, p.lessons);
  if (!p || !t) return { title: "Pack Not Found" };
  return {
    title: `${t} | ${packKind(p)} ${p.week} | ${packCourse(p).courseTitle}`,
    description:
      part === PART_GAMES
        ? `Play the ${p.week} pack games online: type your answers and watch the code breaker message appear. Printable on A4.`
        : `${t}. Key ideas, worked examples and practice from the ${p.week} ${packKind(p)}, printable on A4.`,
  };
}

export async function PackPart({ course, params }: PartParams & { course: PackCourseKey }) {
  const { week, part } = await params;
  const pack = getPack(week, course);
  if (!pack || !packParts(pack).includes(part)) notFound();
  const lesson = pack.lessons.find((l) => lessonPart(l.n) === part);

  return (
    <div className="pk-wrap">
      <PackPrintStyle pack={pack} />
      <PackHeader pack={pack} current={part}>
        <PackToolbar links={[{ href: packHref(pack.id), label: "Pack contents" }]} />
      </PackHeader>
      <div className="pk-sheet">
        <div className="pk">
          {part === PART_ALL && (
            <>
              <CoverView pack={pack} linkParts={false} />
              {pack.warmup && <WarmupView pack={pack} />}
              {pack.lessons.map((L) => (
                <LessonView key={L.n} pack={pack} lesson={L} />
              ))}
              <QuizView pack={pack} />
            </>
          )}
          {part === PART_WARMUP && <WarmupView pack={pack} />}
          {lesson && <LessonView pack={pack} lesson={lesson} />}
          {part === PART_GAMES && <GamesView pack={pack} />}
          {part === PART_QUIZ && <QuizView pack={pack} />}
        </div>
      </div>
    </div>
  );
}
