import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjectsSection() {
  const featured = getFeaturedProjects();

  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            index="02"
            label="Selected Work"
            title="Concept studies built to demonstrate craft and systems."
            description="Each study pairs clear visual hierarchy with connected operational workflows—transparently labeled as concept work."
          />
          <Button href="/work" variant="secondary" size="md" className="self-start sm:self-end">
            <span>View All Studies</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Asymmetric Editorial Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {featured.map((project, index) => {
            const isLead = index === 0;
            const isDarkSurface = project.visualTheme.surface === "#1A1A18";

            return (
              <Reveal
                key={project.slug}
                delay={index * 0.08}
                className={isLead ? "lg:col-span-12" : "lg:col-span-6"}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className={`group block h-full rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 ${
                    isDarkSurface
                      ? "border-[var(--border-dark)] bg-[var(--bg-dark-surface)] text-[var(--bg-canvas)]"
                      : "border-[var(--border-light)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]/40"
                  }`}
                >
                  <div
                    className={`p-6 sm:p-8 ${
                      isLead
                        ? "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
                        : "flex h-full flex-col justify-between gap-6"
                    }`}
                  >
                    <div className={isLead ? "lg:col-span-7 space-y-4" : "space-y-4"}>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={isDarkSurface ? "dark" : "concept"}>
                          {project.conceptLabel}
                        </Badge>
                        <Badge
                          variant={
                            project.category === "Automation" ? "pine" : "vermilion"
                          }
                        >
                          {project.category}
                        </Badge>
                      </div>

                      <h3 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
                        {project.title}
                      </h3>

                      <p
                        className={`text-sm sm:text-base leading-relaxed ${
                          isDarkSurface
                            ? "text-[var(--ink-dark-muted)]"
                            : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {project.summary}
                      </p>
                    </div>

                    <div
                      className={
                        isLead
                          ? "lg:col-span-5 flex flex-col justify-between gap-5 rounded-xl border p-5 sm:p-6 " +
                            (isDarkSurface
                              ? "border-[var(--border-dark)] bg-[var(--ink-primary)]"
                              : "border-[var(--border-light)] bg-[var(--bg-canvas)]")
                          : "space-y-5 pt-4 border-t " +
                            (isDarkSurface
                              ? "border-[var(--border-dark)]"
                              : "border-[var(--border-light)]")
                      }
                    >
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                              isDarkSurface
                                ? "border-[var(--border-dark)] text-[var(--ink-dark-muted)]"
                                : "border-[var(--border-light)] text-[var(--ink-muted)]"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="font-mono text-xs uppercase tracking-[0.08em]">
                          Inspect Concept Study
                        </span>
                        <span
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
