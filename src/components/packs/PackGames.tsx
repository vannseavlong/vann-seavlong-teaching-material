// Foundation pack games: the print layout (A4 mode and print, same as the PDF) plus a playable
// version for web mode (PackGamesClient). Code breaker answers map to letters through the key.
import type { CSSProperties, ReactNode } from "react";
import katex from "katex";
import { PackTex, PackText } from "./PackText";
import { CodeBreaker, FdpTable, MagicSquares, TimesGrid } from "./PackGamesClient";
import AnswerCheck from "./AnswerCheck";
import { byWord, fmtInt } from "./byWord";
import type { PackGame, PackQA } from "@/lib/packs/types";
import { answerSpec } from "@/lib/packs/check";

const MATH_RE = /(?<!\\)\$(.+?)(?<!\\)\$/g;

/** Trusted figure HTML/SVG from the pack build with $maths$ rendered by KaTeX. */
export function PackHtml({ html, className }: { html: string; className?: string }) {
  const out = html.replace(MATH_RE, (_m, t: string) => katex.renderToString(t, { throwOnError: false, output: "html" }));
  return <div className={className} dangerouslySetInnerHTML={{ __html: out }} />;
}

export function GameTag() {
  return <span className="pk-tag pk-gm">Game</span>;
}

function Print({ children }: { children: ReactNode }) {
  return <div className="pk-print">{children}</div>;
}

function codePrint(g: Extract<PackGame, { kind: "code" }>) {
  let n = 0;
  return (
    <Print>
      <div className={`pk-grid ${g.wide ? "pk-c2" : "pk-c3"}`}>
        {g.items.map((it, i) => (
          <div key={i} className="pk-cq">
            <span className="pk-qn">{i + 1}</span>
            <span className="pk-cqt">
              <PackTex tex={it.qTex} />
            </span>
            <div className="pk-lbox" />
          </div>
        ))}
      </div>
      <div className="pk-keyrow">
        <b>Key:</b>
        {g.key.map((k) => (
          <span key={k.a}>
            {fmtInt(k.a)} = <b>{k.c}</b>
          </span>
        ))}
      </div>
      <div className="pk-msg-label">Secret message:</div>
      <div className="pk-msg">
        {byWord(g.message, [...g.message].map((ch, i) => {
          if (ch === " ") return <div key={i} className="pk-mgap" />;
          n += 1;
          return (
            <div key={i} className="pk-mcell">
              <div className="pk-mbox" />
              {n}
            </div>
          );
        }))}
      </div>
    </Print>
  );
}

function QsGame({ g, lessonN }: { g: Extract<PackGame, { kind: "qs" }>; lessonN: number }) {
  return (
    <>
      <div className={`pk-grid pk-c${g.cols}`}>
        {g.items.map((it: PackQA, i) => {
          const spec = answerSpec(it.a, it.q);
          return (
            <div key={i} className="pk-qbox" style={{ "--wh": `${Math.max(Math.round((it.h ?? 12) * 1.5), 19)}mm` } as CSSProperties}>
              <div className="pk-qt">
                <span className="pk-qn">{i + 1}</span>
                <PackText text={it.q} />
              </div>
              <div className="pk-sp" />
              {spec && <AnswerCheck spec={spec} label={`Lesson ${lessonN} ${g.title} question ${i + 1}`} />}
              <div className="pk-al">Answer</div>
            </div>
          );
        })}
      </div>
    </>
  );
}

const FDP_COLS = ["f", "d", "p"] as const;

export function GameView({ g, lessonN, id }: { g: PackGame; lessonN: number; id: string }) {
  let body: ReactNode = null;
  if (g.kind === "code") {
    body = (
      <>
        {codePrint(g)}
        <div className="a4-hide">
          <CodeBreaker
            questions={g.items.map((it, i) => (
              <PackTex key={i} tex={it.qTex} />
            ))}
            answers={g.items.map((it) => it.a)}
            keyPairs={g.key}
            message={g.message}
            wide={g.wide}
          />
        </div>
      </>
    );
  } else if (g.kind === "grid") {
    body = (
      <>
        <Print>
          <table className="pk-gg">
            <tbody>
              <tr>
                <th className="pk-x">×</th>
                {g.cols.map((c, j) => (
                  <th key={j}>{c}</th>
                ))}
              </tr>
              {g.rows.map((r, i) => (
                <tr key={i}>
                  <th>{r}</th>
                  {g.cols.map((_c, j) => (
                    <td key={j} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pk-time">
            <span>
              <b>Time:</b>
            </span>
            <span>Monday ______ s</span>
            <span>Wednesday ______ s</span>
            <span>Friday ______ s</span>
          </div>
        </Print>
        <div className="a4-hide">
          <TimesGrid rows={g.rows} cols={g.cols} storageKey={`pack-grid-best:${id}`} />
        </div>
      </>
    );
  } else if (g.kind === "magic") {
    body = (
      <>
        <Print>
          <div className="pk-mags">
            {g.squares.map((m, s) => (
              <div key={s} className="pk-mag">
                <table>
                  <tbody>
                    {[0, 1, 2].map((r) => (
                      <tr key={r}>
                        {[0, 1, 2].map((c) => (
                          <td key={c}>{m.blanks.some(([br, bc]) => br === r && bc === c) ? "" : m.sq[r][c]}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="pk-tot">Total: ________</div>
              </div>
            ))}
          </div>
        </Print>
        <div className="a4-hide">
          <MagicSquares squares={g.squares} />
        </div>
      </>
    );
  } else if (g.kind === "table") {
    const tex = (row: (typeof g.rows)[number], c: (typeof FDP_COLS)[number]) =>
      c === "f" ? row.fTex : c === "d" ? row.dTex : row.pTex;
    const names = { f: "fraction", d: "decimal", p: "percentage" };
    body = (
      <>
        <Print>
          <table className="pk-fdp">
            <tbody>
              <tr>
                <th>Fraction</th>
                <th>Decimal</th>
                <th>Percentage</th>
              </tr>
              {g.rows.map((row, i) => (
                <tr key={i}>
                  {FDP_COLS.map((c) => (
                    <td key={c}>{c === row.given ? <PackTex tex={tex(row, c)} /> : null}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Print>
        <div className="a4-hide">
          <FdpTable
            rows={g.rows.map((row, i) =>
              FDP_COLS.map((c) =>
                c === row.given
                  ? { given: <PackTex tex={tex(row, c)} /> }
                  : { spec: answerSpec(`$${tex(row, c)}$`)!, label: `Row ${i + 1} ${names[c]}` }
              )
            )}
          />
        </div>
      </>
    );
  } else if (g.kind === "qs") {
    body = <QsGame g={g} lessonN={lessonN} />;
  }

  return (
    <div id={id} className="pk-game">
      <div className="pk-hd">
        <GameTag />
        <span className="pk-ti">
          <PackText text={g.title} />
        </span>
      </div>
      <div className="pk-stem">
        <PackText text={g.stem} />
      </div>
      {body}
    </div>
  );
}

/** Answers for games that are not self-checking (qs kind). */
export function gameAnswers(g: PackGame): string[] | null {
  return g.kind === "qs" ? g.items.map((it) => it.a) : null;
}
