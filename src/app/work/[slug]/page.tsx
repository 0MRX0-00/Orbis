import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisualPreview } from "@/components/work/ProjectVisualPreview";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Concept Study Not Found" };
  }

  return {
    title: `${project.title} — Concept Study`,
    description: project.summary,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const contactServiceParam =
    project.category === "Web Design" ? "New Website" : "Business Automation";

  return (
    <main id="main-content" className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Breadcrumb / Back link */}
        <div className="mb-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Concept Studies</span>
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="concept">{project.conceptLabel}</Badge>
            <Badge
              variant={project.category === "Web Design" ? "vermilion" : "pine"}
            >
              {project.category}
            </Badge>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[var(--ink-primary)]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl font-medium text-[var(--ink-muted)] max-w-3xl">
            {project.subtitle}
          </p>

          <p className="text-base leading-relaxed text-[var(--ink-muted)] max-w-3xl">
            {project.summary}
          </p>
        </header>

        {/* Bespoke visual preview */}
        <Reveal className="mt-10 sm:mt-12">
          <ProjectVisualPreview project={project} className="shadow-sm" />
        </Reveal>

        {/* Challenge & Approach */}
        <section className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 border-t border-[var(--border-light)] pt-10">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
                [01]
              </span>{" "}
              The Challenge
            </p>
            <h2 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
              Operational &amp; UX friction
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
              {project.challenge}
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
                [02]
              </span>{" "}
              The Approach
            </p>
            <h2 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
              Architectural solution
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
              {project.approach}
            </p>
          </div>
        </section>

        {/* Deliverables & Technologies */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-[var(--border-light)] pt-10">
          <div className="md:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
                [03]
              </span>{" "}
              Deliverables
            </p>
            <ul className="space-y-2.5">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--ink-primary)]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-vermilion)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
                [04]
              </span>{" "}
              Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Target Outcomes */}
        <section className="mt-12 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
                [05]
              </span>{" "}
              Intended Design &amp; Operational Objectives
            </p>
            <Badge variant="concept">CONCEPT STUDY</Badge>
          </div>
          <p className="text-xs text-[var(--ink-muted)]">
            These objectives describe what this architecture is engineered to
            achieve—not reported past client metrics.
          </p>
          <ul className="space-y-2.5 pt-1">
            {project.targetOutcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-3 text-sm sm:text-base text-[var(--ink-primary)]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-pine)] shrink-0"
                  aria-hidden="true"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="mt-12 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-dark-surface)] text-[var(--bg-canvas)] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-dark-muted)]">
              Build something similar
            </p>
            <h2 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
              Need {project.category.toLowerCase()} tailored to your team?
            </h2>
          </div>
          <Button
            href={`/contact?service=${encodeURIComponent(contactServiceParam)}`}
            size="lg"
            className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--bg-canvas)] hover:bg-[var(--accent-vermilion)] hover:border-[var(--accent-vermilion)] hover:text-white shrink-0"
          >
            Start an Enquiry
          </Button>
        </section>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Concept study navigation"
          className="mt-14 pt-8 border-t border-[var(--border-light)] grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            className="group rounded-xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-5 hover:border-[var(--ink-primary)] transition-colors"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous Study</span>
            </div>
            <div className="mt-2 font-sans text-lg font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-vermilion-text)] transition-colors">
              {prevProject.title}
            </div>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group rounded-xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-5 hover:border-[var(--ink-primary)] transition-colors sm:text-right"
          >
            <div className="flex items-center sm:justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              <span>Next Study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <div className="mt-2 font-sans text-lg font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-vermilion-text)] transition-colors">
              {nextProject.title}
            </div>
          </Link>
        </nav>
      </div>
    </main>
  );
}
