// Checks a typed answer against a part's AnswerCheckSpec (see ReviewPart.check).
// num:  one or more numbers (fractions, mixed numbers, decimals, standard form, $ and % allowed);
//       optional form rules (simplest fraction, mixed number, improper fraction, standard form).
// expr: an algebraic expression, compared by evaluating both at random values of the variables.
//       "x = ..." is accepted. factorised: the answer must be a product, not a sum.
// eq:   an equation, accepted if it is a non-zero multiple of the model equation.
// text: exact match after removing spaces and case.

export type AnswerCheckSpec =
  | { kind: "num"; values: number[]; ordered?: boolean; form?: "simplest" | "mixed" | "improper" | "standard"; hint?: string }
  | { kind: "expr"; vars: string[]; answer: string; factorised?: boolean; hint?: string }
  | { kind: "eq"; vars: string[]; answer: string; hint?: string }
  | { kind: "text"; accept: string[]; hint?: string };

export type CheckResult = { ok: boolean; message: string };

// ─── Numbers ──────────────────────────────────────────────────────────────────

type ParsedNum = { value: number; kind: "int" | "dec" | "frac" | "mixed" | "std"; num?: number; den?: number; mant?: number };

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

function cleanNumText(s: string): string {
  return s
    .replace(/[−–]/g, "-")
    .replace(/[×·*]/g, "x")
    .replace(/÷/g, "/")
    .replace(/[$%°]/g, "")
    .replace(/\b[A-Za-z]\s*=/g, " ") // "x = 6"
    .trim();
}

/** Removes units and words (seconds, years, names) from one answer */
const stripWords = (s: string) =>
  s
    .replace(/cm\s*(\^?2|²)/gi, " ")
    .replace(/\b(?!x\b)(?!e\d)[A-Za-z]{2,}\b/g, " ")
    .replace(/(\d)\s*s\b/g, "$1")
    .replace(/[()]/g, " ")
    .trim();

function parseOneNumber(raw: string): ParsedNum | null {
  const t = raw.trim().replace(/\s+/g, " ");
  if (!t) return null;
  let m = t.match(/^(-?)(\d+) (\d+)\/(\d+)$/);
  if (m) {
    const [w, n, d] = [Number(m[2]), Number(m[3]), Number(m[4])];
    if (d === 0) return null;
    const v = w + n / d;
    return { value: m[1] ? -v : v, kind: "mixed", num: n, den: d };
  }
  const s = t.replace(/(\d) (?=\d{3}\b)/g, "$1").replace(/,(?=\d{3}\b)/g, "").replace(/\s/g, "");
  m = s.match(/^(-?\d*\.?\d+)(?:x10\^?\(?(-?\d+)\)?|e(-?\d+))$/i);
  if (m) {
    const mant = Number(m[1]);
    const p = Number(m[2] ?? m[3]);
    return { value: mant * 10 ** p, kind: "std", mant };
  }
  m = s.match(/^(-?\d+)\/(-?\d+)$/);
  if (m) {
    const [n, d] = [Number(m[1]), Number(m[2])];
    if (d === 0) return null;
    return { value: n / d, kind: "frac", num: Math.abs(n), den: Math.abs(d) };
  }
  if (/^-?\d+$/.test(s)) return { value: Number(s), kind: "int" };
  if (/^-?\d*\.\d+$/.test(s)) return { value: Number(s), kind: "dec" };
  return null;
}

const close = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.abs(b) + 1e-15;

function checkNum(input: string, spec: Extract<AnswerCheckSpec, { kind: "num" }>): CheckResult {
  const parts = cleanNumText(input)
    .split(/,|;|\band\b|\bor\b/i)
    .map((p) => stripWords(p))
    .filter(Boolean);
  const nums = parts.map(parseOneNumber);
  if (nums.length === 0 || nums.some((n) => n === null))
    return { ok: false, message: "I could not read that. Type fractions as 3/4, mixed numbers as 5 4/11, powers of 10 as 3 x 10^5." };
  const got = nums as ParsedNum[];
  if (got.length !== spec.values.length)
    return { ok: false, message: spec.values.length === 1 ? "Give one answer." : `Give ${spec.values.length} answers, separated by commas.` };

  let match: boolean;
  if (spec.ordered) match = got.every((g, i) => close(g.value, spec.values[i]));
  else {
    const left = [...spec.values];
    match = got.every((g) => {
      const i = left.findIndex((v) => close(g.value, v));
      if (i < 0) return false;
      left.splice(i, 1);
      return true;
    });
  }
  if (!match) return { ok: false, message: spec.ordered ? "Not quite. Check your values and their order, then try again." : "Not quite. Check your working and try again." };

  for (const g of got) {
    if (spec.form === "simplest") {
      if ((g.kind === "frac" || g.kind === "mixed") && gcd(g.num!, g.den!) !== 1)
        return { ok: false, message: "Right value, but simplify the fraction fully." };
      if (g.kind === "frac" && g.den === 1) return { ok: false, message: "Right value, but write it as a whole number." };
    }
    if (spec.form === "mixed") {
      if (g.kind === "frac" && g.num! >= g.den!) return { ok: false, message: "Right value, but write it as a mixed number." };
      if (g.kind === "mixed" && (g.num! >= g.den! || gcd(g.num!, g.den!) !== 1))
        return { ok: false, message: "Right value, but write the fraction part in its simplest form." };
      if (g.kind === "frac" && gcd(g.num!, g.den!) !== 1) return { ok: false, message: "Right value, but simplify the fraction fully." };
    }
    if (spec.form === "improper") {
      if (g.kind !== "frac") return { ok: false, message: "Right value, but write it as an improper fraction such as 43/8." };
    }
    if (spec.form === "standard") {
      if (g.kind !== "std" || Math.abs(g.mant!) < 1 || Math.abs(g.mant!) >= 10)
        return { ok: false, message: "Right value, but write it in standard form a x 10^n with 1 ≤ a < 10." };
    }
  }
  return { ok: true, message: "Correct." };
}

// ─── Expressions ──────────────────────────────────────────────────────────────

type Node = { f: (env: Record<string, number>) => number; top: "add" | "mul" | "neg" | "atom" | "pow" };

class ParseError extends Error {}

function tokenize(src: string): string[] {
  const s = src
    .replace(/[−–]/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/π/g, "pi")
    .replace(/√/g, "sqrt");
  const out: string[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    const num = s.slice(i).match(/^\d*\.?\d+/);
    if (num) {
      out.push(num[0]);
      i += num[0].length;
      continue;
    }
    if (s.startsWith("sqrt", i)) {
      out.push("sqrt");
      i += 4;
      continue;
    }
    if (s.startsWith("pi", i)) {
      out.push("pi");
      i += 2;
      continue;
    }
    if (/[A-Za-z]/.test(c) || "+-*/^()".includes(c)) {
      out.push(c);
      i++;
      continue;
    }
    throw new ParseError(`Unexpected "${c}"`);
  }
  return out;
}

function parseExpr(src: string, vars: string[]): Node {
  const toks = tokenize(src);
  let p = 0;
  const peek = () => toks[p];
  const eat = (t?: string) => {
    const x = toks[p];
    if (t && x !== t) throw new ParseError(`Expected "${t}"`);
    p++;
    return x;
  };
  const startsAtom = (t?: string) => t !== undefined && (/^[\d.]/.test(t) || /^[A-Za-z]/.test(t) || t === "(");

  function expr(): Node {
    let left = term();
    let isSum = false;
    while (peek() === "+" || peek() === "-") {
      const op = eat();
      const a = left.f;
      const b = term().f;
      left = { f: op === "+" ? (e) => a(e) + b(e) : (e) => a(e) - b(e), top: "add" };
      isSum = true;
    }
    return isSum ? left : left;
  }
  function term(): Node {
    let left = unary();
    let isProd = false;
    for (;;) {
      const t = peek();
      if (t === "*" || t === "/") {
        eat();
        const a = left.f;
        const b = unary().f;
        left = { f: t === "*" ? (e) => a(e) * b(e) : (e) => a(e) / b(e), top: "mul" };
        isProd = true;
      } else if (startsAtom(t)) {
        const a = left.f;
        const b = power().f;
        left = { f: (e) => a(e) * b(e), top: "mul" };
        isProd = true;
      } else break;
    }
    return isProd ? left : left;
  }
  function unary(): Node {
    if (peek() === "-") {
      eat();
      const a = unary();
      return { f: (e) => -a.f(e), top: a.top === "mul" || a.top === "atom" || a.top === "pow" ? a.top : "neg" };
    }
    if (peek() === "+") {
      eat();
      return unary();
    }
    return power();
  }
  function power(): Node {
    const base = atom();
    if (peek() === "^") {
      eat();
      const ex = unary().f;
      const b = base.f;
      return { f: (e) => b(e) ** ex(e), top: "pow" };
    }
    return base;
  }
  function atom(): Node {
    const t = peek();
    if (t === undefined) throw new ParseError("The expression ends too early");
    if (t === "(") {
      eat("(");
      const inner = expr();
      eat(")");
      return { f: inner.f, top: inner.top === "add" ? "atom" : inner.top };
    }
    if (/^[\d.]/.test(t)) {
      eat();
      const v = Number(t);
      return { f: () => v, top: "atom" };
    }
    if (t === "pi") {
      eat();
      return { f: () => Math.PI, top: "atom" };
    }
    if (t === "sqrt") {
      eat();
      const a = power().f;
      return { f: (e) => Math.sqrt(a(e)), top: "atom" };
    }
    if (/^[A-Za-z]$/.test(t)) {
      if (!vars.includes(t)) throw new ParseError(`Use only the letters ${vars.join(", ")}`);
      eat();
      return { f: (e) => e[t], top: "atom" };
    }
    throw new ParseError(`Unexpected "${t}"`);
  }

  const n = expr();
  if (p < toks.length) throw new ParseError(`Unexpected "${toks[p]}"`);
  return n;
}

/** Random sample points with values away from 0 and from small integers (avoids zero denominators). */
function samples(vars: string[], count = 8): Record<string, number>[] {
  let seed = 12345;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  return Array.from({ length: count }, () => Object.fromEntries(vars.map((v) => [v, 1.13 + rand() * 2.71])));
}

function stripLhs(input: string): string {
  const i = input.indexOf("=");
  return i >= 0 ? input.slice(i + 1) : input;
}

function checkExpr(input: string, spec: Extract<AnswerCheckSpec, { kind: "expr" }>): CheckResult {
  let s: Node;
  try {
    s = parseExpr(stripLhs(input), spec.vars);
  } catch (e) {
    return { ok: false, message: e instanceof ParseError ? `I could not read that: ${e.message}.` : "I could not read that." };
  }
  const a = parseExpr(spec.answer, spec.vars);
  let compared = 0;
  for (const env of samples(spec.vars)) {
    const x = s.f(env);
    const y = a.f(env);
    if (!Number.isFinite(y)) continue;
    if (!Number.isFinite(x) || Math.abs(x - y) > 1e-7 * Math.max(1, Math.abs(y))) return { ok: false, message: "Not quite. Check your working and try again." };
    compared++;
  }
  if (compared === 0) return { ok: false, message: "I could not check that answer." };
  if (spec.factorised && (s.top === "add" || !/\(/.test(input)))
    return { ok: false, message: "That is equal, but it is not factorised. Write it as a product with brackets." };
  return { ok: true, message: spec.factorised ? "Correct. Expand it to check you took out every common factor." : "Correct." };
}

function checkEq(input: string, spec: Extract<AnswerCheckSpec, { kind: "eq" }>): CheckResult {
  const sides = input.split("=");
  if (sides.length !== 2) return { ok: false, message: "Write an equation with one = sign." };
  const [al, ar] = spec.answer.split("=");
  let L: Node, R: Node;
  try {
    L = parseExpr(sides[0], spec.vars);
    R = parseExpr(sides[1], spec.vars);
  } catch (e) {
    return { ok: false, message: e instanceof ParseError ? `I could not read that: ${e.message}.` : "I could not read that." };
  }
  const AL = parseExpr(al, spec.vars);
  const AR = parseExpr(ar, spec.vars);
  let ratio: number | null = null;
  for (const env of samples(spec.vars)) {
    const s = L.f(env) - R.f(env);
    const a = AL.f(env) - AR.f(env);
    if (Math.abs(a) < 1e-9) continue;
    const r = s / a;
    if (!Number.isFinite(r) || Math.abs(r) < 1e-9) return { ok: false, message: "Not quite. Check your equation and try again." };
    if (ratio === null) ratio = r;
    else if (Math.abs(r - ratio) > 1e-7 * Math.max(1, Math.abs(ratio))) return { ok: false, message: "Not quite. Check your equation and try again." };
  }
  return ratio === null ? { ok: false, message: "I could not check that equation." } : { ok: true, message: "Correct." };
}

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "").replace(/[−–]/g, "-");

export function checkAnswer(input: string, spec: AnswerCheckSpec): CheckResult {
  if (!input.trim()) return { ok: false, message: "Type your answer first." };
  switch (spec.kind) {
    case "num":
      return checkNum(input, spec);
    case "expr":
      return checkExpr(input, spec);
    case "eq":
      return checkEq(input, spec);
    case "text":
      return spec.accept.some((a) => norm(a) === norm(input)) ? { ok: true, message: "Correct." } : { ok: false, message: "Not quite. Try again." };
  }
}

/** Default line under the answer box */
export function checkHint(spec: AnswerCheckSpec): string {
  if (spec.hint) return spec.hint;
  switch (spec.kind) {
    case "num":
      return spec.values.length > 1
        ? "Separate answers with commas. Fractions as 3/4, mixed numbers as 5 4/11."
        : spec.form === "standard"
          ? "Type standard form as 3.2 x 10^5 (or 3.2 x 10^-5)."
          : "Fractions as 3/4, mixed numbers as 5 4/11.";
    case "expr":
      return "Use ^ for powers, / for division, brackets where needed, pi for π, sqrt( ) for a square root.";
    case "eq":
      return "Type an equation, for example 3x + 2 = 20.";
    default:
      return "";
  }
}
