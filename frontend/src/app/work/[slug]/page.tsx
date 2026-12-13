import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PORTFOLIO_WORLDS, SITE_BRAND } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyView } from "@/components/sections/CaseStudyView";
import { ContactPortal } from "@/components/sections/ContactPortal";

export function generateStaticParams() {
  return PORTFOLIO_WORLDS.map((world) => ({ slug: world.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_WORLDS.find((w) => w.slug === slug);
  if (!project) return { title: "World Not Found" };

  return {
    title: `${project.name} — ${SITE_BRAND.name}`,
    description: project.shortDescription,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PORTFOLIO_WORLDS.findIndex((w) => w.slug === slug);
  if (idx === -1) {
    notFound();
  }
  const project = PORTFOLIO_WORLDS[idx];
  const nextProject = PORTFOLIO_WORLDS[(idx + 1) % PORTFOLIO_WORLDS.length];

  return (
    <div className="min-h-screen bg-[#05070a] text-[#e8eef5]">
      <Navbar />
      <CaseStudyView project={project} nextProject={nextProject} />
      <Footer />
      <ContactPortal />
    </div>
  );
}
