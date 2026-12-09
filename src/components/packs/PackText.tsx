import { Fragment, type ReactNode } from "react";
import katex from "katex";

// Pack text format (from data.py): $inline maths$, **bold**, and \$ for a literal dollar sign.
const MATH_RE = /(?<!\\)\$(.+?)(?<!\\)\$/g;

function tex(math: string) {
  return katex.renderToString(math, { throwOnError: false, output: "html" });
}

/** Bare KaTeX (no dollar signs). */
export function PackTex({ tex: t, className }: { tex: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: tex(t) }} />;
}

function plain(text: string, key: string): ReactNode[] {
  const t = text.replace(/\\\$/g, "$");
  return t.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <b key={`${key}-${i}`}>{part}</b> : <Fragment key={`${key}-${i}`}>{part}</Fragment>
  );
}

/** Rich pack text: plain words, **bold** and $maths$. */
export function PackText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(MATH_RE)) {
    out.push(...plain(text.slice(last, m.index), `t${i}`));
    out.push(<span key={`m${i}`} dangerouslySetInnerHTML={{ __html: tex(m[1]) }} />);
    last = (m.index ?? 0) + m[0].length;
    i++;
  }
  out.push(...plain(text.slice(last), "end"));
  return <>{out}</>;
}
