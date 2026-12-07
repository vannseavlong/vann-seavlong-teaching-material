"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import type { FinderCourse, FinderCurriculum, FinderData } from "./finder-data";

const STORAGE_KEY = "tc-finder";

type Choice = { curriculum: string; level: string; subject: string };

function readStored(): Partial<Choice> {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function store(c: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
  } catch {
    /* storage blocked: the choice just is not remembered */
  }
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Make any partial choice valid: unknown or missing parts fall back to the first option. */
function normalise(data: FinderData, want: Partial<Choice>, fixed?: string): Choice {
  const cur = data.curricula.find((c) => c.id === (fixed ?? want.curriculum)) ?? data.curricula[0];
  const level = cur.levels.find((l) => l.id === want.level)?.id ?? cur.levels[0]?.id ?? "any";
  const subs = subjectsIn(cur, level);
  const subject = want.subject && subs.includes(want.subject) ? want.subject : "all";
  return { curriculum: cur.id, level, subject };
}

function subjectsIn(cur: FinderCurriculum, level: string): string[] {
  return [...new Set(cur.courses.filter((c) => c.levelIds.includes(level)).map((c) => c.subjectId))];
}

function StepTitle({ n, children }: { n: number; children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-2.5 text-base font-semibold text-ink">
      <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white">
        {n}
      </span>
      {children}
    </h3>
  );
}

function chipClass(on: boolean) {
  return `rounded-full border px-4 py-1.5 text-sm transition-colors ${
    on ? "border-accent bg-accent text-white" : "border-line bg-surface text-ink-body hover:border-line-strong"
  }`;
}

function CourseCard({ c }: { c: FinderCourse }) {
  const counts = [c.units > 0 && plural(c.units, c.unitLabel), c.materials > 0 && plural(c.materials, "material")].filter(Boolean);
  return (
    <li>
      <Link
        href={c.href}
        className="group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent"
      >
        <span className="text-base font-semibold text-ink group-hover:text-accent">{c.title}</span>
        <span className="mt-1.5 flex-1 text-sm text-ink-muted line-clamp-3">{c.description}</span>
        <span className="mt-4 flex items-center justify-between gap-3 text-xs text-ink-faint">
          <span>{c.soon ? "Coming soon" : counts.join(" · ") || "Materials coming soon"}</span>
          <span className="flex items-center gap-1 text-sm font-medium text-accent">
            Open course
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
          </span>
        </span>
      </Link>
    </li>
  );
}

/**
 * Three-step course finder: curriculum, then grade (and subject when a grade has more than one),
 * then the matching courses. The choice lives in the URL (?curriculum=&grade=&subject=) so it can be
 * shared, and in localStorage so it is remembered. `fixedCurriculum` hides step 1 (curriculum pages).
 */
export default function CourseFinder({ data, fixedCurriculum }: { data: FinderData; fixedCurriculum?: string }) {
  const [choice, setChoice] = useState<Choice>(() => normalise(data, {}, fixedCurriculum));

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const fromUrl = { curriculum: q.get("curriculum") ?? undefined, level: q.get("grade") ?? undefined, subject: q.get("subject") ?? undefined };
    const want = fromUrl.curriculum || fromUrl.level ? fromUrl : readStored();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync from URL / browser storage after hydration
    setChoice(normalise(data, want, fixedCurriculum));
    // A shared link like /?curriculum=aia#find: jump to the finder once the choice is applied.
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }, [data, fixedCurriculum]);

  const update = (want: Partial<Choice>) => {
    const next = normalise(data, { ...choice, ...want }, fixedCurriculum);
    setChoice(next);
    store(next);
    const q = new URLSearchParams(window.location.search);
    if (!fixedCurriculum) q.set("curriculum", next.curriculum);
    q.set("grade", next.level);
    if (next.subject === "all") q.delete("subject");
    else q.set("subject", next.subject);
    window.history.replaceState(null, "", `${window.location.pathname}?${q.toString()}${window.location.hash}`);
  };

  const cur = data.curricula.find((c) => c.id === choice.curriculum)!;
  const subs = subjectsIn(cur, choice.level);
  const shown = cur.courses.filter(
    (c) => c.levelIds.includes(choice.level) && (choice.subject === "all" || c.subjectId === choice.subject)
  );
  const levelName = cur.levels.find((l) => l.id === choice.level)?.name;
  let step = 0;

  return (
    <div className="space-y-8">
      {!fixedCurriculum && (
        <div>
          <StepTitle n={++step}>Choose your curriculum</StepTitle>
          <div role="group" aria-label="Curriculum" className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.curricula.map((c) => {
              const on = c.id === choice.curriculum;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => update({ curriculum: c.id, level: undefined, subject: "all" })}
                  className={`flex flex-col rounded-lg border p-4 text-left transition-colors ${
                    on ? "border-accent bg-accent-soft ring-1 ring-accent" : "border-line bg-surface hover:border-line-strong"
                  }`}
                >
                  <span className="text-base font-semibold text-ink">{c.name}</span>
                  <span className="mt-1 text-sm text-ink-muted line-clamp-2">{c.description}</span>
                  <span className="mt-3 text-xs text-ink-faint">
                    {[c.levels.filter((l) => l.id !== "any").map((l) => l.name).join(", "), plural(c.courses.length, "course")]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {cur.courses.length === 0 ? (
        <p className="text-ink-muted">Courses for this curriculum are coming soon.</p>
      ) : (
        <>
          <div>
            <StepTitle n={++step}>Choose your grade</StepTitle>
            <div role="group" aria-label="Grade" className="mt-3 flex flex-wrap gap-2">
              {cur.levels.map((l) => (
                <button key={l.id} type="button" aria-pressed={l.id === choice.level} onClick={() => update({ level: l.id, subject: "all" })} className={chipClass(l.id === choice.level)}>
                  {l.name}
                </button>
              ))}
            </div>
            {subs.length > 1 && (
              <div role="group" aria-label="Subject" className="mt-3 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm text-ink-muted">Subject:</span>
                {["all", ...subs].map((s) => (
                  <button key={s} type="button" aria-pressed={s === choice.subject} onClick={() => update({ subject: s })} className={chipClass(s === choice.subject)}>
                    {s === "all" ? "All" : (data.subjects.find((x) => x.id === s)?.name ?? s)}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <StepTitle n={++step}>
              Open your course
              <span className="font-normal text-ink-faint">
                {" "}
                · {[cur.name, levelName].filter(Boolean).join(", ")}
              </span>
            </StepTitle>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2" aria-live="polite">
              {shown.map((c) => (
                <CourseCard key={c.id} c={c} />
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
