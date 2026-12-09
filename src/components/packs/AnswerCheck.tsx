"use client";

import { useState } from "react";
import { checkInput, inputHint, type CheckSpec } from "@/lib/packs/check";

/** Type an answer and check it (web mode only; hidden in A4 and print). */
export default function AnswerCheck({ spec, label }: { spec: CheckSpec; label: string }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<null | boolean>(null);

  function check() {
    if (!value.trim()) return;
    setResult(checkInput(spec, value));
  }

  return (
    <div className="pk-check a4-hide">
      <input
        type="text"
        inputMode={spec.t === "list" || spec.t === "rem" ? "text" : "decimal"}
        autoComplete="off"
        spellCheck={false}
        aria-label={label}
        placeholder={inputHint(spec)}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setResult(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") check();
        }}
        className={result === null ? "" : result ? "pk-ok" : "pk-no-ok"}
      />
      <button type="button" onClick={check} disabled={!value.trim()}>
        Check
      </button>
      <span className="pk-verdict" aria-live="polite">
        {result === true && "✓ Correct"}
        {result === false && "Not yet. Try again."}
      </span>
    </div>
  );
}
