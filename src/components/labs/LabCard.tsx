import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { labHref, type Lab } from "@/content/labs";
import { getSubject } from "@/lib/catalog";

/** Lab on the hub and the home teaser: subject, title, one line, course tags. */
export default function LabCard({ lab }: { lab: Lab }) {
  return (
    <Link
      href={labHref(lab)}
      className="group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">{getSubject(lab.subjectId)?.name}</p>
      <h3 className="mt-1 text-base font-semibold text-ink group-hover:text-accent">{lab.title}</h3>
      <p className="mt-1.5 flex-1 text-sm text-ink-muted">{lab.summary}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-1.5">
          {lab.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-2 py-0.5 text-xs text-ink-muted">
              {t}
            </li>
          ))}
        </ul>
        <HugeiconsIcon icon={ArrowRight01Icon} size={18} className="shrink-0 text-ink-faint group-hover:text-accent" />
      </div>
    </Link>
  );
}
