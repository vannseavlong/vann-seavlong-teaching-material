"use client";

import { useState, type ReactNode } from "react";

type Item = { slug: string; subjectId: string; node: ReactNode };

/** Subject chips over server-rendered lab cards. Without JS every card shows. */
export default function LabFilter({ subjects, items }: { subjects: { id: string; name: string }[]; items: Item[] }) {
  const [subject, setSubject] = useState("all");
  const chips = [{ id: "all", name: "All subjects" }, ...subjects];
  const shown = items.filter((i) => subject === "all" || i.subjectId === subject);

  return (
    <>
      {subjects.length > 1 && (
        <div role="group" aria-label="Subject" className="mb-6 flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={subject === c.id}
              onClick={() => setSubject(c.id)}
              className={`rounded-full border px-4 py-1.5 text-sm ${
                subject === c.id ? "border-accent bg-accent text-white" : "border-line bg-surface text-ink-body hover:border-line-strong"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <li key={i.slug}>{i.node}</li>
        ))}
      </ul>
    </>
  );
}
