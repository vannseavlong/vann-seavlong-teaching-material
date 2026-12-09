// Weekly Student Pack views. One markup for both display modes: web mode reads as a page
// (answers behind Reveal, no writing space); A4 mode (html[data-mode="a4"]) shows the PDF layout
// with writing boxes, fixed columns and page breaks. Styles: src/app/igcse/packs/pack.css.
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { PackTex, PackText } from "./PackText";
import type { Accent, Pack, PackLesson, PackQA, PackSet } from "@/lib/packs/types";
import { lessonPart, packHref, PART_ALL, PART_QUIZ } from "@/lib/packs";

const ACCENT: Record<Accent | "navy", [string, string, string]> = {
  blue: ["#2563eb", "#eff4ff", "#c7d7fe"],
  teal: ["#0d9488", "#ecfdf9", "#a7e9dd"],
  amber: ["#d97706", "#fff8eb", "#fcd9a5"],
  purple: ["#7c3aed", "#f5f0ff", "#d8c8fb"],
  pink: ["#db2777", "#fdf0f6", "#f8c4da"],
  navy: ["#0f2a4a", "#f1f5f9", "#cbd5e1"],
};

export const BOOK = "Cambridge IGCSE Mathematics Core and Extended Coursebook (3rd ed.)";

function accentStyle(a: Accent | "navy"): CSSProperties {
  const [c, l, m] = ACCENT[a];
  return { "--a": c, "--al": l, "--am": m } as CSSProperties;
}

/** Writing height on paper, same rule as the PDF renderer (render.py qbox). */
const writeMm = (h: number) => Math.max(Math.round(h * 1.5), 19);

function Tag({ ext }: { ext: boolean }) {
  return ext ? <span className="pk-tag pk-ext">Extended</span> : <span className="pk-tag pk-core">Core</span>;
}

function Ref({ sec }: { sec: string }) {
  return <span className="pk-ref">[{sec}]</span>;
}

function Sect({ id, title }: { id?: string; title: string }) {
  return (
    <div id={id} className="pk-sect">
      <div className="pk-bar" />
      <h2>{title}</h2>
    </div>
  );
}

function AnswerLine() {
  return <div className="pk-al">Answer</div>;
}

function AnswerList({ items, start = 1, label = "Show answers" }: { items: string[]; start?: number; label?: string }) {
  return (
    <Reveal label={label} openLabel="Hide answers" className="pk-answers a4-hide" contentClassName="pk-answers-body">
      <ol start={start}>
        {items.map((a, i) => (
          <li key={i}>
            <PackText text={a} />
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

function QBox({ n, qa, h, label }: { n: number; qa: PackQA; h: number; label?: ReactNode }) {
  return (
    <div className="pk-qbox" style={{ "--wh": `${writeMm(qa.h ?? h)}mm` } as CSSProperties}>
      <div className="pk-qt">
        <span className="pk-qn">{n}</span>
        {label}
        <PackText text={qa.q} />
      </div>
      <div className="pk-sp" />
      <AnswerLine />
    </div>
  );
}

function PracticeSet({ s }: { s: PackSet }) {
  return (
    <div id={`set-${s.code.toLowerCase()}`} className="pk-set">
      <div className="pk-keep pk-head">
        <div className="pk-set-hd">
          <span className="pk-code">Set {s.code}</span>
          <span className="pk-ti">
            <PackText text={s.title} />
          </span>
          <Ref sec={s.sec} />
          <Tag ext={s.ext} />
        </div>
        {s.intro && (
          <div className="pk-intro">
            <PackText text={s.intro} />
          </div>
        )}
      </div>
      <div className={`pk-grid pk-c${s.cols}`}>
        {s.items.map((it, i) => (
          <QBox key={i} n={i + 1} qa={it} h={s.h} />
        ))}
      </div>
      <AnswerList items={s.items.map((it) => it.a)} />
    </div>
  );
}

function repeatRow(r: PackLesson["repeat"][number], i: number) {
  return (
    <div key={i} className="pk-rpr">
      <div className="pk-no">{i + 1}</div>
      <div className="pk-sk">
        <PackText text={r.skill} />
      </div>
      {r.rounds.map((rd, k) => (
        <div key={k}>
          <span className="pk-round">Round {String.fromCharCode(65 + k)}</span>
          <PackTex tex={rd.qTex} />
          <div className="pk-wbox" />
        </div>
      ))}
    </div>
  );
}

function homeworkItem(q: PackQA, i: number) {
  return (
    <div key={i} className="pk-hwq">
      <div className="pk-n">{i + 1}</div>
      <div>
        <PackText text={q.q} />
        <div className="pk-wl" />
        <div className="pk-wl" />
      </div>
    </div>
  );
}

export function LessonView({ pack, lesson: L }: { pack: Pack; lesson: PackLesson }) {
  return (
    <section className="pk-lesson pk-page" style={accentStyle(L.accent)} aria-label={`Lesson ${L.n}`}>
      <div className="pk-banner">
        <div className="pk-num">
          <small>Lesson</small>
          <span>{L.n}</span>
        </div>
        <div>
          <h1>{L.title}</h1>
          <div className="pk-meta">
            {L.day} {L.date} · {L.chapter} · Sections {L.secs}
          </div>
        </div>
      </div>
      <div className="pk-objective">
        <b>Objective:</b> <PackText text={L.objective} />
      </div>

      <Sect id="ideas" title="Key ideas" />
      <div className="pk-ideas">
        {L.ideas.map((d, i) => (
          <div key={i} className="pk-idea">
            <div className="pk-term">
              <PackText text={d.term} />
            </div>
            <div className="pk-mean">
              <PackText text={d.meaning} />
            </div>
            <div className="pk-ex">
              <PackTex tex={d.exampleTex} />
            </div>
          </div>
        ))}
      </div>
      <div className="pk-tips">
        {L.tips.map((t, i) => (
          <div key={i} className="pk-tip">
            <div className="pk-tt">
              Tip: <PackText text={t.title} />
            </div>
            <PackText text={t.text} />
          </div>
        ))}
      </div>

      {L.examples.map((e, i) => {
        const card = (
        <div className="pk-example">
          <div className="pk-hd">
            <span className="pk-no">Example {i + 1}</span>
            <span className="pk-ti">
              <PackText text={e.title} />
            </span>
            <Ref sec={e.sec} />
            {e.ext && <Tag ext />}
          </div>
          <div className="pk-bd">
            <PackText text={e.q} />
            <ol>
              {e.steps.map((st, j) => (
                <li key={j}>
                  <PackText text={st} />
                </li>
              ))}
            </ol>
            <span className="pk-final">
              Answer: <PackText text={e.ans} />
            </span>
          </div>
        </div>
        );
        // Keep the section heading with the first example (no heading alone at a page bottom).
        return i === 0 ? (
          <div key={i} className="pk-keep">
            <Sect id="examples" title="Worked examples" />
            {card}
          </div>
        ) : (
          <div key={i}>{card}</div>
        );
      })}

      <Sect id="practice" title="Practice" />
      {L.sets.map((s) => (
        <PracticeSet key={s.code} s={s} />
      ))}

      <Sect id="challenge" title="Challenge" />
      {L.challenges.map((c, ci) => (
        <div key={ci} className="pk-chal">
          <div className="pk-keep">
            <div className="pk-hd">
              <span className="pk-ti">
                <PackText text={c.title} />
              </span>
              <Ref sec={c.sec} />
            </div>
            <div className="pk-stem">
              <PackText text={c.stem} />
            </div>
          </div>
          <div className="pk-grid pk-c2">
            {c.versions.map((v, k) => (
              <QBox
                key={k}
                n={k + 1}
                qa={v}
                h={20}
                label={<span className="pk-vlabel">Version {String.fromCharCode(65 + k)} </span>}
              />
            ))}
          </div>
          <AnswerList items={c.versions.map((v) => v.a)} />
        </div>
      ))}

      <div className="pk-keep">
        <Sect id="repeat" title="Repeat practice" />
        <div className="pk-intro">
          The same skills three times with new numbers. Round A in this lesson, Round B as the next warm-up, Round C at
          home or in Friday review.
        </div>
        <div className="pk-time">
          <span>
            <b>Time taken:</b>
          </span>
          <span>Round A ______ min</span>
          <span>Round B ______ min</span>
          <span>Round C ______ min</span>
        </div>
        <div className="pk-rpr pk-rph" aria-hidden>
          <div />
          <div>Skill</div>
          <div>Round A</div>
          <div>Round B</div>
          <div>Round C</div>
        </div>
        {L.repeat.length > 0 && repeatRow(L.repeat[0], 0)}
      </div>
      {L.repeat.slice(1).map((r, i) => repeatRow(r, i + 1))}
      <AnswerList
        label="Show repeat practice answers"
        items={L.repeat.map((r) => r.rounds.map((rd, k) => `${String.fromCharCode(65 + k)}: $${rd.aTex}$`).join("   "))}
      />

      <div className="pk-keep">
        <Sect id="homework" title={L.n === pack.lessons.length ? "Weekend homework" : "Homework"} />
        {L.homework.length > 0 && homeworkItem(L.homework[0], 0)}
      </div>
      {L.homework.slice(1).map((q, i) => homeworkItem(q, i + 1))}
    </section>
  );
}

export function QuizView({ pack }: { pack: Pack }) {
  const secs = `${pack.lessons[0].secs.split(" to ")[0]} to ${pack.lessons[pack.lessons.length - 1].secs.split(" to ").pop()}`;
  const extQ = pack.quiz.map((q, i) => (q.ext ? i + 1 : 0)).filter(Boolean);
  const last = pack.lessons[pack.lessons.length - 1];
  return (
    <section className="pk-lesson pk-quiz pk-page" style={accentStyle("navy")} aria-label="Weekly quiz">
      <div className="pk-banner">
        <div className="pk-num">
          <small>Quiz</small>
          <span>Q</span>
        </div>
        <div>
          <h1>Weekly quiz: Chapters {pack.chapters.join(" and ")}</h1>
          <div className="pk-meta">
            {last.day} {last.date} · Sections {secs} · Non-calculator · {pack.quizMinutes} minutes
          </div>
        </div>
      </div>
      <div className="pk-lines">
        <div className="pk-line">Name</div>
        <div className="pk-line">Score ______ / {pack.coreTotal}</div>
      </div>
      <div className="pk-objective">
        <b>Marks:</b> Core total <b>{pack.coreTotal}</b>.{" "}
        {extQ.length > 0 && (
          <>
            Question {extQ.join(", ")} {extQ.length > 1 ? "are" : "is"} Extended: +{pack.extTotal} marks (out of{" "}
            {pack.coreTotal + pack.extTotal}).{" "}
          </>
        )}
        Show all your working.
      </div>
      {pack.quiz.map((q, i) => (
        <div
          key={i}
          className="pk-qq"
          style={{ "--wh": `${Math.round(q.h * 1.45) + 8}mm` } as CSSProperties}
        >
          <div className="pk-top">
            <span className="pk-qn">{i + 1}</span>
            <span className="pk-qtext">
              <PackText text={q.q} /> <Ref sec={q.sec} /> {q.ext && <Tag ext />}
            </span>
            <span className="pk-marks">
              {q.m} mark{q.m > 1 ? "s" : ""}
            </span>
          </div>
          <div className="pk-sp" />
          <AnswerLine />
        </div>
      ))}
    </section>
  );
}

export function CoverView({ pack, linkParts = true }: { pack: Pack; linkParts?: boolean }) {
  const first = pack.lessons[0];
  const last = pack.lessons[pack.lessons.length - 1];
  const rows = [
    ...pack.lessons.map((L) => ({
      key: lessonPart(L.n),
      dot: String(L.n),
      color: ACCENT[L.accent][0],
      day: `${L.day} ${L.date.split(" ")[0]}`,
      title: L.title,
      secs: `Sections ${L.secs}`,
    })),
    {
      key: PART_QUIZ,
      dot: "Q",
      color: ACCENT.navy[0],
      day: `${last.day} ${last.date.split(" ")[0]}`,
      title: `Weekly quiz, Chapters ${pack.chapters.join(" and ")}`,
      secs: `Sections ${first.secs.split(" to ")[0]} to ${last.secs.split(" to ").pop()}`,
    },
  ];
  return (
    <section className="pk-cover" style={accentStyle("navy")}>
      <div className="pk-cover-top">
        <div className="pk-kicker">Cambridge IGCSE Mathematics 0580 · Student Pack</div>
        <h1>
          Grade 9 Mathematics
          <br />
          {pack.title}
        </h1>
        <div className="pk-sub">
          {pack.week} · Coursebook Chapter {pack.chapters.join(" and Chapter ")}
        </div>
        <div className="pk-book">{BOOK}</div>
      </div>
      <div className="pk-lines pk-a4-only">
        <div className="pk-line">Name</div>
        <div className="pk-line">Class</div>
      </div>
      <div>
        <h2>How to use this pack</h2>
        <div className="pk-steps">
          <div className="pk-step">
            <div className="pk-n">1</div>
            <b>Read and follow.</b> Read the key ideas and tips, then follow each worked example step by step.
          </div>
          <div className="pk-step">
            <div className="pk-n">2</div>
            <b>Practise in the boxes.</b> Work through each set from easy to harder. Show your working and write the
            answer on the line.
          </div>
          <div className="pk-step">
            <div className="pk-n">3</div>
            <b>Repeat and review.</b> Do Repeat practice Round A in class, B next lesson, C at home. Try to be faster
            and more accurate each time.
          </div>
        </div>
      </div>
      <div>
        <h2>Contents</h2>
        <div className="pk-contents">
          {rows.map((r) => {
            const inner = (
              <>
                <div className="pk-dot" style={{ background: r.color }}>
                  {r.dot}
                </div>
                <div className="pk-day">{r.day}</div>
                <div className="pk-tt">{r.title}</div>
                <div className="pk-secs">{r.secs}</div>
              </>
            );
            return linkParts ? (
              <Link key={r.key} href={`${packHref(pack.id)}/${r.key}`} className="pk-crow">
                {inner}
              </Link>
            ) : (
              <div key={r.key} className="pk-crow">
                {inner}
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <h2>Legend</h2>
        <div className="pk-legend">
          <span>
            <Tag ext={false} /> Everyone does this
          </span>
          <span>
            <Tag ext /> Extended tier only. Skip if you are Core.
          </span>
          <span>
            <span className="pk-ref">[1.3]</span> Section in your coursebook
          </span>
        </div>
      </div>
    </section>
  );
}

/** Page footer for print: pack title, week, Page x of y (Chrome supports @page margin boxes). */
export function PackPrintStyle({ pack }: { pack: Pack }) {
  const label = `IGCSE Mathematics 0580 Student Pack · ${pack.week}`.replace(/["\\]/g, "");
  const css = `@page pack { size: A4; margin: 13mm 13mm 16mm 13mm;
  @bottom-left { content: "${label}"; font: 8pt Inter, sans-serif; color: #64748b; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 8pt Inter, sans-serif; color: #64748b; } }`;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

export { PART_ALL };
