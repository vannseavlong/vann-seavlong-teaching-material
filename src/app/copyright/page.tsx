import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/lib/catalog";
import { AUTHOR, AUTHOR_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Copyright and educational use",
  description: "What this site is for, which books and syllabuses it follows, and how their owners are credited.",
};

/** Syllabus documents whose notation or topic lists the site follows. Titles only: no text is reproduced. */
const SYLLABUS_REFERENCES = [
  {
    cite: "International Baccalaureate Organization. Mathematics: analysis and approaches guide and Mathematics: applications and interpretation guide (first assessment 2021).",
    used: "Topic lists and SL / HL split for the IB DP Mathematics courses.",
  },
  {
    cite: "International Baccalaureate Organization. Mathematics: applications and interpretation formula booklet (first assessment 2021).",
    used: "Symbols and notation in IB AI lessons and papers, so they match the exam.",
  },
];

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="py-6 border-t border-line first:border-t-0">
    <h2 className="text-lg font-semibold text-ink mb-3">{title}</h2>
    <div className="space-y-3 text-sm text-ink-body max-w-[72ch]">{children}</div>
  </section>
);

export default function CopyrightPage() {
  const books = courses.filter((c) => c.source);
  return (
    <main className="pt-14 bg-surface min-h-screen">
      <header className="border-b border-line bg-surface-alt">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">Copyright and educational use</h1>
          <p className="mt-3 text-ink-muted max-w-[62ch]">
            This site supports the students{" "}
            <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer author" className="text-accent hover:underline">
              {AUTHOR}
            </a>{" "}
            teaches. It is free, has no adverts and sells nothing.
          </p>
        </div>
      </header>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pb-12">
        <Section title="Educational purpose only">
          <p>
            Every lesson, summary, worked example, practice question, paper and lab on this site is written by the
            teacher for teaching and revision. The site is not a substitute for the textbooks and official documents
            below: students should use their own copies.
          </p>
        </Section>

        <Section title="What is and is not taken from published books">
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              Taken: the titles and order of chapters, so a student can match a lesson to their book, and standard
              mathematical notation.
            </li>
            <li>
              Not taken from textbooks: no text, worked examples, exercises, diagrams or images are copied from any
              coursebook.
            </li>
            <li>Each course that follows a book names it, with a full reference at the bottom of the course page.</li>
          </ul>
        </Section>

        <Section title="IB past-paper and Questionbank questions">
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              A few IB AI revision papers (for example IB Past Paper Practice, Set 2 and the End of Semester Practice
              Paper) set questions from IB past papers or the IB Questionbank, so students can practise real exam
              wording.
            </li>
            <li>
              Each such paper states its source and credits the International Baccalaureate Organization; past-paper
              questions show their IB code. Worked solutions and diagrams are written for this course.
            </li>
            <li>All other papers, worksheets and practice sets are original questions written by the teacher.</li>
          </ul>
        </Section>

        <Section title="Books followed by a course">
          {books.length === 0 ? (
            <p>None yet.</p>
          ) : (
            <ul className="space-y-4">
              {books.map((c) => {
                const s = c.source!;
                return (
                  <li key={c.id}>
                    <p>
                      {s.authors.join(" and ")} ({s.year}). <cite>{s.title}</cite>
                      {s.edition ? ` (${s.edition})` : ""}. {s.publisher}.{s.isbn ? ` ISBN ${s.isbn}.` : ""}
                    </p>
                    <p className="text-ink-muted">
                      Used by{" "}
                      <Link href={`${c.href}#reference`} className="text-accent hover:underline">
                        {c.title}
                      </Link>
                      : {s.used.toLowerCase()}.
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </Section>

        <Section title="Syllabus documents">
          <ul className="space-y-4">
            {SYLLABUS_REFERENCES.map((r) => (
              <li key={r.cite}>
                <p>{r.cite}</p>
                <p className="text-ink-muted">Used for: {r.used}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Trademarks and affiliation">
          <p>
            International Baccalaureate and IB are trademarks of the International Baccalaureate Organization.
            Cambridge IGCSE is a trademark of Cambridge University Press &amp; Assessment. School and curriculum names
            are used only to say which students a course is for.
          </p>
          <p>
            This site is not affiliated with, endorsed by or an official site of the International Baccalaureate
            Organization, Cambridge University Press &amp; Assessment, Herrington International School, AIA or any
            other school or publisher named here.
          </p>
        </Section>

        <Section title="Corrections and removal">
          <p>
            If you own the rights to something referred to here and want a reference corrected or removed, contact{" "}
            <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer author" className="text-accent hover:underline">
              {AUTHOR}
            </a>{" "}
            through the portfolio site and it will be changed promptly.
          </p>
        </Section>
      </div>
    </main>
  );
}
