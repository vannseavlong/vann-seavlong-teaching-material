import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPack, hasGames, packHref, packs, PART_ALL, PART_GAMES } from "@/lib/packs";
import { CoverView, PackPrintStyle } from "@/components/packs/PackViews";
import PackToolbar from "@/components/packs/PackToolbar";
import PackHeader from "@/components/packs/PackHeader";

export function generateStaticParams() {
  return packs.map((p) => ({ week: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ week: string }> }): Promise<Metadata> {
  const { week } = await params;
  const p = getPack(week);
  if (!p) return { title: "Pack Not Found" };
  return {
    title: `${p.title} | ${p.tier === "foundation" ? "Foundation Pack" : "Student Pack"} ${p.week} | Grade 9 Cambridge IGCSE Mathematics`,
    description: `${p.tier === "foundation" ? "Foundation booster. " : `Chapters ${p.chapters.join(" and ")}: `}${p.lessons.map((l) => l.title).join("; ")}. Practice sets${hasGames(p) ? ", games" : ""}, challenges, homework and a Friday quiz. Printable on A4.`,
  };
}

export default async function PackCoverPage({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  const pack = getPack(week);
  if (!pack) notFound();
  return (
    <div className="pk-wrap">
      <PackPrintStyle pack={pack} />
      <PackHeader pack={pack} current={null}>
        <PackToolbar
          links={[
            { href: `${packHref(pack.id)}/${PART_ALL}`, label: "View whole pack" },
            ...(hasGames(pack) ? [{ href: `${packHref(pack.id)}/${PART_GAMES}`, label: "Play the games" }] : []),
            ...(pack.pdf ? [{ href: pack.pdf, label: "Download PDF" }] : []),
          ]}
        />
      </PackHeader>
      <div className="pk-sheet">
        <div className="pk">
          <CoverView pack={pack} />
        </div>
      </div>
    </div>
  );
}
