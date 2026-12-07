import type { Metadata } from "next";
import LabCard from "@/components/labs/LabCard";
import LabFilter from "@/components/labs/LabFilter";
import { labs } from "@/content/labs";
import { subjects } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Simulation Lab",
  description: "Interactive graphs and diagrams for IB Mathematics and Grade 10 Physics: move a slider and see the result change.",
};

export default function LabsHub() {
  const used = subjects.filter((s) => labs.some((l) => l.subjectId === s.id));
  return (
    <main className="pt-14 bg-surface min-h-screen">
      <header className="border-b border-line bg-surface-alt">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">Simulation Lab</h1>
          <p className="mt-3 text-ink-muted max-w-[62ch]">
            Move a slider and watch the graph or diagram change. Each lab lists what to look for and links back to its lesson.
          </p>
        </div>
      </header>
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8">
        <LabFilter
          subjects={used.map((s) => ({ id: s.id, name: s.name }))}
          items={labs.map((l) => ({ slug: l.slug, subjectId: l.subjectId, node: <LabCard lab={l} /> }))}
        />
      </div>
    </main>
  );
}
