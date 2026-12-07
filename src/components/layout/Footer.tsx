import Link from "next/link";
import { curricula } from "@/lib/catalog";
import { AUTHOR, AUTHOR_URL, SITE_NAME } from "@/lib/site";
import { LogoMark } from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="print:hidden bg-navy-900 text-white/70 py-10 px-4 sm:px-6 text-sm">
      <div className="max-w-[1100px] mx-auto grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 font-semibold text-white">
            <LogoMark size={28} className="rounded-[7px] ring-1 ring-white/25" />
            {SITE_NAME}
          </p>
          <p className="mt-1 max-w-xs">Lessons, practice, revision papers and formula sheets for the courses I teach.</p>
        </div>
        <nav aria-label="Curricula">
          <p className="text-xs uppercase tracking-wide text-white/50 mb-2">Curricula</p>
          <ul className="space-y-1.5">
            {curricula.map((c) => (
              <li key={c.id}>
                <Link href={`/curricula/${c.id}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Materials">
          <p className="text-xs uppercase tracking-wide text-white/50 mb-2">Materials</p>
          <ul className="space-y-1.5">
            <li><Link href="/browse" className="hover:text-white">All courses</Link></li>
            <li><Link href="/practice" className="hover:text-white">Practice and papers</Link></li>
            <li><Link href="/labs" className="hover:text-white">Simulation Lab</Link></li>
            <li><Link href="/reference" className="hover:text-white">Formula sheets</Link></li>
            <li><Link href="/#about" className="hover:text-white">About the teacher</Link></li>
            <li><Link href="/copyright" className="hover:text-white">Copyright and educational use</Link></li>
          </ul>
        </nav>
      </div>
      <p className="max-w-[1100px] mx-auto mt-8 pt-6 border-t border-white/10 text-white/50">
        Created by{" "}
        <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer author" className="underline hover:text-white">
          {AUTHOR}
        </a>
        , 2026. For educational use only. Textbook titles, syllabus names and trademarks belong to
        their owners; see <Link href="/copyright" className="underline hover:text-white">copyright and references</Link>.
      </p>
    </footer>
  );
}
