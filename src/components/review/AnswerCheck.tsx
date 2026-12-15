"use client";

// Type-and-check answer box for a paper part with a `check` spec (web only; print keeps the answer line).
import { useState } from "react";
import { checkAnswer, checkHint, type AnswerCheckSpec, type CheckResult } from "@/lib/answer-check";

export default function AnswerCheck({ spec, id }: { spec: AnswerCheckSpec; id: string }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [tries, setTries] = useState(0);

  const run = () => {
    const r = checkAnswer(value, spec);
    setResult(r);
    if (!r.ok) setTries((t) => t + 1);
  };

  const hint = checkHint(spec);
  const state = result ? (result.ok ? "ok" : "bad") : "idle";

  return (
    <div className="a4-hide print:hidden">
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor={`in-${id}`} className="text-xs font-bold text-navy-900">
          Answer:
        </label>
        <input
          id={`in-${id}`}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setResult(null);
          }}
          onKeyDown={(e) => e.key === "Enter" && run()}
          autoComplete="off"
          spellCheck={false}
          className={`min-w-0 flex-1 rounded-md border bg-white px-3 py-1.5 font-mono text-sm text-ink outline-none focus:ring-2 focus:ring-aa-primary/30 ${
            state === "ok" ? "border-emerald-500" : state === "bad" ? "border-rose-400" : "border-slate-300"
          }`}
          placeholder="Type your answer"
        />
        <button
          type="button"
          onClick={run}
          className="rounded-md bg-aa-primary px-3.5 py-1.5 text-sm font-semibold text-white hover:opacity-90"
        >
          Check
        </button>
      </div>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      {result && (
        <p role="status" className={`mt-1.5 text-sm font-semibold ${result.ok ? "text-emerald-700" : "text-rose-700"}`}>
          {result.ok ? "✓ " : "✗ "}
          {result.message}
          {!result.ok && tries >= 2 && " Stuck? Use Show Answer below to see the worked solution."}
        </p>
      )}
    </div>
  );
}
