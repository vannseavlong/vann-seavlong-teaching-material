import type { ReactNode } from "react";

/** Keep each word of the message on one line: split the cells at the gaps. */
export function byWord(message: string, cells: ReactNode[]) {
  const out: ReactNode[] = [];
  let start = 0;
  [...message, " "].forEach((ch, i) => {
    if (ch !== " ") return;
    if (i > start) out.push(<div key={`w${start}`} className="pk-mword">{cells.slice(start, i)}</div>);
    if (i < message.length) out.push(cells[i]);
    start = i + 1;
  });
  return out;
}

/** Key numbers with thin-space groups from 10 000 up, as printed in the packs (49 600 stays 49 600). */
export const fmtInt = (n: number) => (Math.abs(n) >= 10000 ? n.toLocaleString("en-US").replace(/,/g, "\u2009") : String(n));
