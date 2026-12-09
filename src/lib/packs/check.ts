// Typed-answer checking for pack questions. A model answer gets a check spec only when it is a
// plain number, fraction, percentage, remainder or list of numbers; anything else (words, working,
// two-part answers) stays as "Show answers" only. Pure functions: used on the server to build the
// spec and in the browser to mark what the student typed.

/** Exact rational number [numerator, denominator], denominator > 0, lowest terms. */
export type Rat = [number, number];

export type CheckSpec =
  /** Whole number or decimal. `exact` keeps trailing zeros that matter (rounding to 1 d.p. gives 13.0). */
  | { t: "num"; v: Rat; exact?: string; pct?: boolean }
  /** Fraction answer: the student must give the same form (mixed or improper, simplest form). */
  | { t: "frac"; w: number; n: number; d: number; neg: boolean }
  | { t: "rem"; q: number; r: number }
  | { t: "list"; v: Rat[]; ordered: boolean };

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

function rat(n: number, d: number): Rat {
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
}

function decRat(s: string): Rat | null {
  const m = /^(-?)(\d*)(?:\.(\d+))?$/.exec(s);
  if (!m || (m[2] === "" && !m[3])) return null;
  const frac = m[3] ?? "";
  const n = Number((m[2] || "0") + frac);
  return rat(m[1] ? -n : n, 10 ** frac.length);
}

const same = (a: Rat, b: Rat) => a[0] === b[0] && a[1] === b[1];

/** One TeX number: 1\,016, -5, 0.35, 75\%, 2\tfrac{1}{4}, \tfrac{3}{4}. */
function texNumber(raw: string): CheckSpec | null {
  let s = raw
    .replace(/\\[,;:! ]/g, "")
    .replace(/\{,\}/g, "")
    .replace(/\s+/g, "")
    .replace(/^\\square=/, "")
    .replace(/\^\\circ\\mathrm\{C\}$/, "")
    .replace(/\^\\circ$/, "");
  let pct = false;
  if (s.endsWith("\\%")) {
    pct = true;
    s = s.slice(0, -2);
  }
  const f = /^(-?)(\d*)\\[td]?frac\{?(\d+)\}?\{?(\d+)\}?$/.exec(s);
  if (f && !pct) {
    return { t: "frac", neg: f[1] === "-", w: Number(f[2] || 0), n: Number(f[3]), d: Number(f[4]) };
  }
  const v = decRat(s);
  if (!v) return null;
  const exact = /\.\d*0$/.test(s) ? s : undefined;
  return { t: "num", v, ...(exact ? { exact } : {}), ...(pct ? { pct } : {}) };
}

/**
 * Check spec for a model answer in pack text format ($maths$, \$ money), or null when the
 * answer is not a single value a student can type. `question` decides whether list order matters.
 */
export function answerSpec(answer: string, question = ""): CheckSpec | null {
  let a = answer.trim();
  // Trailing unit words: "$216$ seats", "$445$ km".
  a = a.replace(/^(\$[^$]+\$)\s+[a-z]+(?: [a-z]+)?$/i, "$1");
  // Money without maths: \$375, \$6.50.
  const money = /^-?\\\$(\d+(?:\.\d+)?)$/.exec(a);
  if (money) {
    const v = decRat(money[1]);
    return v ? { t: "num", v: a.startsWith("-") ? [-v[0], v[1]] : v } : null;
  }
  // Remainder: "$62$ r $4$" or bare "586\text{ r }3".
  const rem = /^\$?([\d\\,]+)\$?\s*(?:r|\\text\{ r \})\s*\$?(\d+)\$?$/.exec(a);
  if (rem) return { t: "rem", q: Number(rem[1].replace(/\\,/g, "")), r: Number(rem[2]) };
  const m = /^\$([^$]+)\$$/.exec(a);
  const body = m ? m[1] : /^[-\d\\.,{}a-z%\s]+$/i.test(a) ? a : null;
  if (!body) return null;
  // List of numbers: "1, 2, 5, 10" or "3\,019,\ 3\,091".
  const parts = body.split(/(?<!\\),\\?\s*(?=[-\d\\])/).filter((p) => p !== "");
  if (parts.length > 1 && parts.every((p) => /^\s*-?[\d\\,]+\s*$/.test(p))) {
    const vals = parts.map((p) => texNumber(p));
    if (vals.every((v) => v?.t === "num")) {
      return { t: "list", v: vals.map((v) => (v as { v: Rat }).v), ordered: /order/i.test(question) };
    }
    return null;
  }
  return texNumber(body);
}

/** What the student typed: 1016, 1 016, 1,016, -5, 0.35, 75%, 3/4, 2 1/4, 62 r 4, $375. */
function inputNumber(raw: string): { v: Rat; w: number; n: number; d: number; isFrac: boolean; text: string; pct: boolean } | null {
  let s = raw.trim().replace(/^\$/, "").replace(/−/g, "-");
  const pct = s.endsWith("%");
  if (pct) s = s.slice(0, -1).trim();
  const fr = /^(-?)(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/.exec(s);
  if (fr) {
    const w = Number(fr[2] ?? 0);
    const n = Number(fr[3]);
    const d = Number(fr[4]);
    if (d === 0) return null;
    const v = rat((w * d + n) * (fr[1] ? -1 : 1), d);
    return { v, w, n, d, isFrac: true, text: s, pct };
  }
  const t = s.replace(/(\d)[ ,](?=\d{3}\b)/g, "$1");
  const v = decRat(t);
  return v ? { v, w: 0, n: 0, d: 1, isFrac: false, text: t, pct } : null;
}

/** True when the typed answer matches the spec. */
export function checkInput(spec: CheckSpec, input: string): boolean {
  const s = input.trim();
  if (!s) return false;
  switch (spec.t) {
    case "num": {
      const x = inputNumber(s);
      if (!x || x.isFrac) return false;
      if (spec.exact) return x.text.replace(/^-?0+(?=\d)/, "") === spec.exact.replace(/^-?0+(?=\d)/, "");
      return same(x.v, spec.v);
    }
    case "frac": {
      const x = inputNumber(s);
      if (!x || !x.isFrac || x.pct) return false;
      const neg = x.v[0] < 0;
      return neg === spec.neg && x.w === spec.w && x.n === spec.n && x.d === spec.d;
    }
    case "rem": {
      const m = /^(\d[\d ,]*?)\s*(?:r|rem|remainder|R)\s*(\d+)$/.exec(s);
      if (!m) return spec.r === 0 && inputNumber(s)?.v[0] === spec.q;
      return Number(m[1].replace(/[ ,]/g, "")) === spec.q && Number(m[2]) === spec.r;
    }
    case "list": {
      const xs = s
        .split(/[,;]\s*|\s+/)
        .filter(Boolean)
        .map((p) => inputNumber(p));
      if (xs.some((x) => !x) || xs.length !== spec.v.length) return false;
      const got = xs.map((x) => x!.v);
      if (spec.ordered) return got.every((g, i) => same(g, spec.v[i]));
      const key = (r: Rat) => r[0] / r[1];
      const a = [...got].sort((p, q) => key(p) - key(q));
      const b = [...spec.v].sort((p, q) => key(p) - key(q));
      return a.every((g, i) => same(g, b[i]));
    }
  }
}

/** Placeholder hint for the answer box. */
export function inputHint(spec: CheckSpec): string {
  switch (spec.t) {
    case "frac":
      return spec.w ? "e.g. 2 1/4" : "e.g. 3/4";
    case "rem":
      return "e.g. 62 r 4";
    case "list":
      return "e.g. 1, 2, 5";
    default:
      return "Your answer";
  }
}
