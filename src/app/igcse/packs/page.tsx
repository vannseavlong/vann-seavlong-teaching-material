import Link from "next/link";
import type { Metadata } from "next";
import { hasGames, packHref, packQuestionCount, packs } from "@/lib/packs";
import { IGCSE_COURSE_HREF } from "@/content/herrington";

export const metadata: Metadata = {
  title: "Weekly Student Packs | Grade 9 Cambridge IGCSE Mathematics",
  description: "Weekly IGCSE Mathematics packs: key ideas, worked examples, practice sets, challenges, repeat practice, homework and a Friday quiz.",
};

export default function PacksIndex() {
  return (
    <div className="mx-auto max-w-[1000px] px-6 pt-28 pb-16">
      <nav className="mb-4 text-sm text-ink-muted">
        <Link href={IGCSE_COURSE_HREF} className="hover:underline">
          Grade 9 Cambridge IGCSE Mathematics
        </Link>{" "}
        › Weekly packs
      </nav>
      <h1 className="mb-6 text-3xl font-extrabold text-ink">Weekly Student Packs</h1>
      <ul className="divide-y divide-line rounded-xl border border-line bg-white">
        {packs.map((p) => (
          <li key={p.id}>
            <Link href={packHref(p.id)} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4 hover:bg-surface-alt">
              <span className="font-semibold text-ink">
                {p.tier === "foundation" ? "Foundation Pack" : "Student Pack"}: {p.title}
              </span>
              <span className="text-sm text-ink-muted">
                {p.week} · Chapters {p.chapters.join(" and ")} · {p.lessons.length} lessons, {packQuestionCount(p)} practice questions
                {hasGames(p) ? " and games" : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
