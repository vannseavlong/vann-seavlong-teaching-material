"use client";

// Playable pack games for web mode. Questions arrive pre-rendered (KaTeX on the server), so this
// file never loads KaTeX. The print layout of each game is rendered separately (PackGames.tsx).
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { checkInput, type CheckSpec } from "@/lib/packs/check";
import { cn } from "@/lib/utils";
import { byWord, fmtInt } from "./byWord";

const toInt = (s: string) => {
  const t = s.trim().replace(/[\s,]/g, "").replace(/−/g, "-");
  return /^-?\d+$/.test(t) ? Number(t) : null;
};

function Controls({ onCheck, onReset, status }: { onCheck: () => void; onReset: () => void; status: ReactNode }) {
  return (
    <div className="pk-gctl">
      <button type="button" className="pk-btn pk-btn-main" onClick={onCheck}>
        Check answers
      </button>
      <button type="button" className="pk-btn" onClick={onReset}>
        Start again
      </button>
      <span className="pk-gstatus" aria-live="polite">
        {status}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------- Code breaker */



export function CodeBreaker({
  questions,
  answers,
  keyPairs,
  message,
  wide = false,
}: {
  wide?: boolean;
  questions: ReactNode[];
  answers: number[];
  keyPairs: { a: number; c: string }[];
  message: string;
}) {
  const [vals, setVals] = useState<string[]>(() => answers.map(() => ""));
  const [checked, setChecked] = useState(false);
  const key = new Map(keyPairs.map((k) => [k.a, k.c]));
  const letterOf = (v: string) => {
    const n = toInt(v);
    return n === null ? "" : (key.get(n) ?? "?");
  };
  const correct = vals.map((v, i) => toInt(v) === answers[i]);
  const nRight = correct.filter(Boolean).length;
  const solved = nRight === answers.length;

  let idx = -1;
  const cells = [...message].map((ch, i) => {
    if (ch === " ") return <div key={i} className="pk-mgap" />;
    idx += 1;
    const q = idx;
    const l = letterOf(vals[q]);
    return (
      <div key={i} className="pk-mcell">
        <div className={cn("pk-mbox", checked && vals[q] && (correct[q] ? "pk-ok" : "pk-no-ok"))}>{l}</div>
        {q + 1}
      </div>
    );
  });

  return (
    <div className="pk-play">
      <div className={cn("pk-cgrid", wide && "pk-cgrid-wide")}>
        {questions.map((q, i) => (
          <label key={i} className={cn("pk-cq", checked && vals[i] && (correct[i] ? "pk-ok" : "pk-no-ok"))}>
            <span className="pk-qn">{i + 1}</span>
            <span className="pk-cqt">{q}</span>
            <span className="pk-eq">=</span>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              aria-label={`Answer to question ${i + 1}`}
              value={vals[i]}
              onChange={(e) => {
                const next = [...vals];
                next[i] = e.target.value;
                setVals(next);
                setChecked(false);
              }}
            />
            <span className="pk-letter" aria-label="Letter from the key">
              {letterOf(vals[i])}
            </span>
          </label>
        ))}
      </div>
      <div className="pk-keyrow">
        <b>Key:</b>
        {keyPairs.map((k) => (
          <span key={k.a}>
            {fmtInt(k.a)} = <b>{k.c}</b>
          </span>
        ))}
      </div>
      <div className="pk-msg-label">Secret message:</div>
      <div className="pk-msg">{byWord(message, cells)}</div>
      <Controls
        onCheck={() => setChecked(true)}
        onReset={() => {
          setVals(answers.map(() => ""));
          setChecked(false);
        }}
        status={
          solved ? (
            <span className="pk-win">Message decoded: {message}</span>
          ) : checked ? (
            `${nRight} of ${answers.length} answers correct. Fix the red ones.`
          ) : (
            "Type each answer. Its letter from the key appears in the message."
          )
        }
      />
    </div>
  );
}

/* ---------------------------------------------------------------- Times-table grid (timed) */

const fmtTime = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
const noSubscribe = () => () => {};

export function TimesGrid({ rows, cols, storageKey }: { rows: number[]; cols: number[]; storageKey: string }) {
  const n = rows.length * cols.length;
  const [vals, setVals] = useState<string[]>(() => Array(n).fill(""));
  const [checked, setChecked] = useState(false);
  const [start, setStart] = useState<number | null>(null);
  const [end, setEnd] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [newBest, setBest] = useState<number | null>(null);
  const stored = useSyncExternalStore(
    noSubscribe,
    () => window.localStorage.getItem(storageKey),
    () => null
  );
  const best = newBest ?? (Number(stored) > 0 ? Number(stored) : null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (start !== null && end === null) {
      timer.current = setInterval(() => setNow(Date.now()), 100);
      return () => {
        if (timer.current) clearInterval(timer.current);
      };
    }
  }, [start, end]);

  const answer = (i: number) => rows[Math.floor(i / cols.length)] * cols[i % cols.length];
  const correct = vals.map((v, i) => toInt(v) === answer(i));
  const nRight = correct.filter(Boolean).length;

  function set(i: number, v: string) {
    const next = [...vals];
    next[i] = v;
    setVals(next);
    setChecked(false);
    const t = Date.now();
    if (start === null) {
      setStart(t);
      setNow(t);
    }
    if (end === null && next.every((x, j) => toInt(x) === answer(j))) {
      const s = start ?? t;
      setEnd(t);
      const ms = t - s;
      if (best === null || ms < best) {
        setBest(ms);
        window.localStorage.setItem(storageKey, String(ms));
      }
    }
  }

  const elapsed = start === null ? 0 : (end ?? now) - start;

  return (
    <div className="pk-play">
      <div className="pk-scroll">
        <table className="pk-gg">
          <thead>
            <tr>
              <th className="pk-x">×</th>
              {cols.map((c, j) => (
                <th key={j}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <th>{r}</th>
                {cols.map((c, j) => {
                  const k = i * cols.length + j;
                  return (
                    <td key={j} className={cn(checked && vals[k] && (correct[k] ? "pk-ok" : "pk-no-ok"))}>
                      <input
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        aria-label={`${r} times ${c}`}
                        value={vals[k]}
                        onChange={(e) => set(k, e.target.value)}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pk-timer">
        <span>
          <b>Time:</b> {fmtTime(elapsed)}
        </span>
        {best !== null && (
          <span>
            <b>Your best:</b> {fmtTime(best)}
          </span>
        )}
      </div>
      <Controls
        onCheck={() => setChecked(true)}
        onReset={() => {
          setVals(Array(n).fill(""));
          setChecked(false);
          setStart(null);
          setEnd(null);
        }}
        status={
          end !== null ? (
            <span className="pk-win">All {n} correct in {fmtTime(elapsed)}.</span>
          ) : checked ? (
            `${nRight} of ${n} correct.`
          ) : (
            "The clock starts when you type the first answer and stops when every square is right."
          )
        }
      />
    </div>
  );
}

/* ---------------------------------------------------------------- Magic squares */

export function MagicSquares({ squares }: { squares: { sq: number[][]; total: number; blanks: [number, number][] }[] }) {
  const blank = (s: number, r: number, c: number) => squares[s].blanks.some(([br, bc]) => br === r && bc === c);
  const init = () => squares.map((m) => ({ cells: m.blanks.map(() => ""), total: "" }));
  const [vals, setVals] = useState(init);
  const [checked, setChecked] = useState(false);

  const ok = squares.map((m, s) => ({
    cells: m.blanks.map(([r, c], k) => toInt(vals[s].cells[k]) === m.sq[r][c]),
    total: toInt(vals[s].total) === m.total,
  }));
  const solved = ok.every((o) => o.total && o.cells.every(Boolean));

  return (
    <div className="pk-play">
      <div className="pk-mags">
        {squares.map((m, s) => (
          <div key={s} className="pk-mag">
            <table>
              <tbody>
                {[0, 1, 2].map((r) => (
                  <tr key={r}>
                    {[0, 1, 2].map((c) => {
                      if (!blank(s, r, c)) return <td key={c}>{m.sq[r][c]}</td>;
                      const k = m.blanks.findIndex(([br, bc]) => br === r && bc === c);
                      const v = vals[s].cells[k];
                      return (
                        <td key={c} className={cn(checked && v && (ok[s].cells[k] ? "pk-ok" : "pk-no-ok"))}>
                          <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            aria-label={`Square ${s + 1}, row ${r + 1}, column ${c + 1}`}
                            value={v}
                            onChange={(e) => {
                              const next = vals.map((x) => ({ ...x, cells: [...x.cells] }));
                              next[s].cells[k] = e.target.value;
                              setVals(next);
                              setChecked(false);
                            }}
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <label className={cn("pk-tot", checked && vals[s].total && (ok[s].total ? "pk-ok" : "pk-no-ok"))}>
              Total:
              <input
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={vals[s].total}
                onChange={(e) => {
                  const next = vals.map((x) => ({ ...x, cells: [...x.cells] }));
                  next[s].total = e.target.value;
                  setVals(next);
                  setChecked(false);
                }}
              />
            </label>
          </div>
        ))}
      </div>
      <Controls
        onCheck={() => setChecked(true)}
        onReset={() => {
          setVals(init());
          setChecked(false);
        }}
        status={
          solved ? (
            <span className="pk-win">All squares solved.</span>
          ) : checked ? (
            "Red boxes are wrong. Check that every row, column and diagonal adds to the total."
          ) : (
            "Find the total from a full row, column or diagonal first."
          )
        }
      />
    </div>
  );
}

/* ---------------------------------------------------------------- Fraction, decimal, percentage table */

export function FdpTable({
  rows,
}: {
  /** Per row, per column (fraction, decimal, percentage): the given value pre-rendered, or the check spec of a blank */
  rows: ({ given: ReactNode } | { spec: CheckSpec; label: string })[][];
}) {
  const init = () => rows.map((r) => r.map(() => ""));
  const [vals, setVals] = useState(init);
  const [checked, setChecked] = useState(false);
  let total = 0;
  let right = 0;
  const ok = rows.map((r, i) =>
    r.map((cell, j) => {
      if ("given" in cell) return true;
      total++;
      const good = checkInput(cell.spec, vals[i][j]);
      if (good) right++;
      return good;
    })
  );

  return (
    <div className="pk-play">
      <div className="pk-scroll">
        <table className="pk-fdp">
          <thead>
            <tr>
              <th>Fraction</th>
              <th>Decimal</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) =>
                  "given" in cell ? (
                    <td key={j}>{cell.given}</td>
                  ) : (
                    <td key={j} className={cn(checked && vals[i][j] && (ok[i][j] ? "pk-ok" : "pk-no-ok"))}>
                      <input
                        type="text"
                        autoComplete="off"
                        aria-label={cell.label}
                        placeholder={j === 0 ? "a/b" : j === 2 ? "%" : ""}
                        value={vals[i][j]}
                        onChange={(e) => {
                          const next = vals.map((x) => [...x]);
                          next[i][j] = e.target.value;
                          setVals(next);
                          setChecked(false);
                        }}
                      />
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Controls
        onCheck={() => setChecked(true)}
        onReset={() => {
          setVals(init());
          setChecked(false);
        }}
        status={
          right === total ? (
            <span className="pk-win">Table complete.</span>
          ) : checked ? (
            `${right} of ${total} correct. Fractions in simplest form, for example 3/4.`
          ) : (
            "Type fractions as 3/4 and percentages as 75%."
          )
        }
      />
    </div>
  );
}
