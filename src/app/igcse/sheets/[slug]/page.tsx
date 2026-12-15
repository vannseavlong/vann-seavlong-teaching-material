import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DataPaper from "@/components/review/DataPaper";
import { getIgcseSheet, igcseSheets } from "@/lib/igcse-sheets";

export function generateStaticParams() {
  return igcseSheets.map((s) => ({ slug: s.paper.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const paper = getIgcseSheet(slug);
  if (!paper) return { title: "Sheet Not Found" };
  return {
    title: `${paper.title} | IGCSE Mathematics`,
    description: `${paper.title}: ${paper.topic}. Key vocabulary, explanations, solved examples and practice with worked answers, exportable as PDF.`,
  };
}

export default async function IgcseSheetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = getIgcseSheet(slug);
  if (!paper) notFound();
  return <DataPaper paper={paper} />;
}
