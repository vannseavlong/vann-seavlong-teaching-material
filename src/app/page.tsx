import Link from "next/link";
import ResourceRow from "@/components/materials/ResourceRow";
import CourseFinder from "@/components/home-learn/CourseFinder";
import HeroSurface from "@/components/home-learn/HeroSurface";
import { finderData } from "@/components/home-learn/finder-data";
import LabCard from "@/components/labs/LabCard";
import { labs } from "@/content/labs";
import { courses, curricula, listResources, recentlyAdded } from "@/lib/catalog";
import { AUTHOR, AUTHOR_BIO, AUTHOR_ROLE, AUTHOR_URL, SITE_TAGLINE } from "@/lib/site";

const STEPS = [
  {
    title: "Lesson",
    text: "Each topic starts with the key idea, then every formula, then worked examples step by step.",
    href: null,
  },
  {
    title: "Practice",
    text: "Type your answers, finish the set, then unlock the model answers with the key to compare.",
    href: "/practice",
  },
  {
    title: "Revision papers",
    text: "Exam-style papers with marks and timing. Print them or export the questions, or the questions with answers, as PDF.",
    href: "/review",
  },
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function Home() {
  const data = finderData();
  const materials = listResources().filter((r) => r.status === "available").length;
  const stats = [
    { n: curricula.length, label: "curricula" },
    { n: courses.length, label: "courses" },
    { n: materials, label: "materials" },
    { n: labs.length, label: "simulation labs" },
  ];

  return (
    <main className="pt-14 bg-surface min-h-screen">
      {/* Hero: what the site is */}
      <HeroSurface>
        <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <h1 className="max-w-[22ch] text-3xl sm:text-[42px] sm:leading-[1.15] font-bold text-ink">
            Maths and science lessons, practice and revision papers
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg text-ink-muted">{SITE_TAGLINE}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#find" className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-accent/30 transition hover:-translate-y-0.5 hover:bg-accent-strong hover:shadow-md hover:shadow-accent/30">
              Find my course
            </a>
            <Link href="/labs" className="rounded-md border border-line-strong bg-surface/80 px-5 py-2.5 text-sm font-medium text-ink backdrop-blur transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">
              Open the Simulation Lab
            </Link>
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-ink-muted">
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-1.5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-xl font-semibold text-ink tabular-nums">{s.n}</dd>
                <span aria-hidden>{s.label}</span>
              </div>
            ))}
          </dl>
        </div>
      </HeroSurface>

      {/* Course finder */}
      <section id="find" aria-labelledby="find-title" className="scroll-mt-16 border-b border-line">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12">
          <h2 id="find-title" className="text-2xl font-bold text-ink">
            Find your course
          </h2>
          <p className="mt-2 text-ink-muted">Three choices and you are in your course.</p>
          <div className="mt-8">
            <CourseFinder data={data} />
          </div>
          <p className="mt-8 text-sm text-ink-muted">
            Choosing between IB Maths AA and AI?{" "}
            <Link href="/ib/aa-vs-ai" className="text-accent hover:underline">
              Read the guide
            </Link>
            . Prefer a full list?{" "}
            <Link href="/browse" className="text-accent hover:underline">
              Browse all courses
            </Link>
            .
          </p>
        </div>
      </section>

      {/* How a course is organised */}
      <section aria-labelledby="how-title" className="border-b border-line bg-surface-alt">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12">
          <h2 id="how-title" className="text-2xl font-bold text-ink">
            How each course is organised
          </h2>
          <p className="mt-2 text-ink-muted">Every unit follows the same order, so you always know what comes next.</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-lg border border-line bg-surface p-5">
                <p className="flex items-center gap-2.5 text-base font-semibold text-ink">
                  <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-accent text-sm font-semibold text-accent">
                    {i + 1}
                  </span>
                  {s.title}
                </p>
                <p className="mt-2 text-sm text-ink-muted">{s.text}</p>
                {s.href && (
                  <Link href={s.href} className="mt-3 inline-block text-sm font-medium text-accent hover:underline">
                    See all {s.title.toLowerCase()}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Simulation Lab teaser */}
      <section aria-labelledby="labs-title" className="border-b border-line">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="labs-title" className="text-2xl font-bold text-ink">
              Simulation Lab
            </h2>
            <Link href="/labs" className="text-sm font-medium text-accent hover:underline">
              See all labs
            </Link>
          </div>
          <p className="mt-2 text-ink-muted">Move a slider and see the graph change. Each lab links back to its lesson.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {labs.slice(0, 3).map((l) => (
              <li key={l.slug}>
                <LabCard lab={l} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About and recently added */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section id="about" aria-labelledby="about-title" className="scroll-mt-16">
          <h2 id="about-title" className="text-2xl font-bold text-ink">
            About the teacher
          </h2>
          <div className="mt-6 flex gap-5">
            <span
              aria-hidden
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xl font-semibold text-white"
            >
              {initials(AUTHOR)}
            </span>
            <div>
              <p className="text-lg font-semibold text-ink">
                <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer author" className="hover:text-accent hover:underline">
                  {AUTHOR}
                </a>
              </p>
              <p className="text-sm text-ink-faint">{AUTHOR_ROLE}</p>
              {AUTHOR_BIO.map((p) => (
                <p key={p} className="mt-3 max-w-[62ch] text-ink-body">
                  {p}
                </p>
              ))}
              <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer author" className="mt-4 inline-block text-sm font-medium text-accent hover:underline">
                View my portfolio
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="recent-title">
          <div className="flex items-baseline justify-between border-b border-line pb-2">
            <h2 id="recent-title" className="text-lg font-semibold text-ink">
              Recently added
            </h2>
            <Link href="/practice" className="text-sm font-medium text-accent hover:underline">
              All materials
            </Link>
          </div>
          <ul>
            {recentlyAdded(3).map((r) => (
              <ResourceRow key={r.id} r={r} showCourse />
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
