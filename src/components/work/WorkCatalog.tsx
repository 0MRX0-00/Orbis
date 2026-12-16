"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectCategory } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisualPreview } from "@/components/work/ProjectVisualPreview";

type FilterValue = "All" | ProjectCategory;

const FILTERS: FilterValue[] = ["All", "Web Design", "Automation"];

function normalizeCategory(param: string | null): FilterValue {
  if (param === "Web Design" || param === "Automation") {
    return param;
  }
  return "All";
}

export function WorkCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const activeCategory = normalizeCategory(searchParams.get("category"));

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  function handleSelectCategory(category: FilterValue) {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div className="space-y-12">
      {/* Filter bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-light)] py-4"
        role="tablist"
        aria-label="Filter concept studies by discipline"
      >
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeCategory === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(filter)}
                className={`relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  isActive
                    ? "text-[var(--bg-canvas)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {isActive &&
                  (prefersReducedMotion ? (
                    <span
                      className="absolute inset-0 rounded-full bg-[var(--ink-primary)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <motion.span
                      layoutId="work-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--ink-primary)]"
                      aria-hidden="true"
                    />
                  ))}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)]">
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "study" : "studies"}
        </p>
      </div>

      {/* Asymmetric editorial grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {filteredProjects.map((project, index) => {
          // Asymmetric rhythm: every 3rd item (0, 3, ...) spans 7 cols, others span 5 or 6
          const isWide = index % 4 === 0 || index % 4 === 3;
          const colSpanClass =
            filteredProjects.length === 1
              ? "lg:col-span-12"
              : isWide
                ? "lg:col-span-7"
                : "lg:col-span-5";

          return (
            <Reveal
              key={project.slug}
              delay={Math.min(index * 0.06, 0.24)}
              className={colSpanClass}
            >
              <article className="group h-full flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6 sm:p-7 transition-colors duration-200 hover:border-[var(--ink-primary)]">
                <div>
                  <Link
                    href={`/work/${project.slug}`}
                    className="block rounded-xl focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-4"
                  >
                    <ProjectVisualPreview
                      project={project}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5"
                    />
                  </Link>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <Badge variant="concept">{project.conceptLabel}</Badge>
                    <Badge
                      variant={
                        project.category === "Web Design" ? "vermilion" : "pine"
                      }
                    >
                      {project.category}
                    </Badge>
                  </div>

                  <h2 className="mt-4 font-sans text-2xl sm:text-[1.65rem] font-medium tracking-[-0.02em] leading-snug text-[var(--ink-primary)]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-[var(--accent-vermilion-text)] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-1.5 text-sm font-medium text-[var(--ink-muted)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border-light)] flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)] group-hover:text-[var(--accent-vermilion-text)] transition-colors"
                    >
                      <span>Inspect Concept Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
