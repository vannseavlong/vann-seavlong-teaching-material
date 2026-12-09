import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPack, lessonPart, packHref, packParts, packs, PART_ALL, PART_GAMES, PART_QUIZ } from "@/lib/packs";
import { CoverView, GamesView, LessonView, PackPrintStyle, QuizView } from "@/components/packs/PackViews";
import PackToolbar from "@/components/packs/PackToolbar";
import PackHeader from "@/components/packs/PackHeader";

export function generateStaticParams() {
  return packs.flatMap((p) => packParts(p).map((part) => ({ week: p.id, part })));
}

function partTitle(part: string, lessons: { n: number; title: string }[]) {
  if (part === PART_ALL) return "Whole pack";
  if (part === PART_QUIZ) return "Weekly quiz";
  if (part === PART_GAMES) return "Games: code breaker, times-table grid, magic squares and more";
  const L = lessons.find((l) => lessonPart(l.n) === part);
  return L ? `Lesson ${L.n}: ${L.title}` : null;
}

export async function generateMetadata({ params }: { params: Promise<{ week: string; part: string }> }): Promise<Metadata> {
  const { week, part } = await params;
  const p = getPack(week);
  const t = p && partTitle(part, p.lessons);
  if (!p || !t) return { title: "Pack Not Found" };
  return {
    title: `${t} | ${p.tier === "foundation" ? "Foundation Pack" : "Student Pack"} ${p.week} | Grade 9 Cambridge IGCSE Mathematics`,
    description:
      part === PART_GAMES
        ? `Play the ${p.week} pack games online: type your answers, see the code breaker message appear, beat the clock on the times-table grid. Printable on A4.`
        : `${t}. Key ideas, worked examples and practice from the ${p.week} Student Pack, printable on A4.`,
  };
}

export default async function PackPartPage({ params }: { params: Promise<{ week: string; part: string }> }) {
  const { week, part } = await params;
  const pack = getPack(week);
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
              {pack.lessons.map((L) => (
                <LessonView key={L.n} pack={pack} lesson={L} />
              ))}
              <QuizView pack={pack} />
            </>
          )}
          {lesson && <LessonView pack={pack} lesson={lesson} />}
          {part === PART_GAMES && <GamesView pack={pack} />}
          {part === PART_QUIZ && <QuizView pack={pack} />}
        </div>
      </div>
    </div>
  );
}
