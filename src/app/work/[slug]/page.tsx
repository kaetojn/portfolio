import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Portfolio } from "@/components/Portfolio";
import { projectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} — Kaeto Ndu`,
    description: p.blurb,
    openGraph: { title: `${p.name} — Kaeto Ndu`, description: p.kind, images: [`/media/${p.slug}.jpg`] },
  };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  if (!projectBySlug(slug)) notFound();
  return <Portfolio initialSlug={slug} />;
}
