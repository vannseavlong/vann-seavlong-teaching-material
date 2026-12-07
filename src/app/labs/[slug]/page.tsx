import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { LAB_VIEWS } from "@/components/labs/registry";
import { getLab, labs } from "@/content/labs";

export const dynamicParams = false;

export function generateStaticParams() {
  return labs.filter((l) => !l.externalHref && LAB_VIEWS[l.slug]).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const lab = getLab((await params).slug);
  if (!lab) return { title: "Lab not found" };
  return { title: `${lab.title} | Simulation Lab`, description: lab.summary };
}

export default async function LabPage({ params }: { params: Promise<{ slug: string }> }) {
  const lab = getLab((await params).slug);
  const view = lab && LAB_VIEWS[lab.slug];
  if (!lab || !view) notFound();

  return (
    <main className="pt-14 bg-surface-alt min-h-screen">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Breadcrumbs items={[{ label: "Simulation Lab", href: "/labs" }, { label: lab.title }]} className="mb-3" />
        <h1 className="text-2xl sm:text-3xl font-bold text-ink">{lab.title}</h1>
        <p className="mt-2 text-ink-muted max-w-[70ch]">{lab.summary}</p>

        <div className="mt-6">
          {view()}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          {lab.notice.length > 0 && (
            <section aria-labelledby="notice" className="rounded-lg border border-line bg-surface p-5">
              <h2 id="notice" className="text-base font-semibold text-ink">
                What to notice
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink-body">
                {lab.notice.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </section>
          )}
          {lab.links.length > 0 && (
            <section aria-labelledby="linked" className="rounded-lg border border-line bg-surface p-5">
              <h2 id="linked" className="text-base font-semibold text-ink">
                Linked lessons
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {lab.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-accent hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
