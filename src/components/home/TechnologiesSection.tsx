import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { technologies } from "@/data/site";

export function TechnologiesSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          label="Deliverable Stack"
          title="Honest, maintainable technology we ship in production."
          description="No buzzword soup—just the proven web and integration tools we use to build fast websites and dependable workflows."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {technologies.map((group, groupIdx) => (
            <Reveal key={group.id} delay={groupIdx * 0.08}>
              <div className="h-full rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6 sm:p-8">
                <div className="border-b border-[var(--border-light)] pb-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-vermilion-text)]">
                    {group.id === "web-design" ? "Frontend & UI" : "Operations & APIs"}
                  </span>
                  <h3 className="mt-2 font-sans text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {group.description}
                  </p>
                </div>

                <dl className="divide-y divide-[var(--border-light)]">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <dt className="font-sans text-base font-medium text-[var(--ink-primary)]">
                        {item.name}
                      </dt>
                      <dd className="font-mono text-xs text-[var(--ink-muted)]">
                        {item.role}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
