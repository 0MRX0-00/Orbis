import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { whyOrbis } from "@/data/site";

export function WhyOrbisSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          label="Why Businesses Choose ORBiS"
          title="Built for teams who value craft and operational clarity."
        />

        <div className="mt-12 border-t border-[var(--border-light)]">
          {whyOrbis.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 0.05}>
              <div className="grid grid-cols-1 gap-4 border-b border-[var(--border-light)] py-7 sm:py-9 lg:grid-cols-12 lg:items-start lg:gap-8">
                <div className="lg:col-span-1 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion-text)] pt-1">
                  [{pillar.index}]
                </div>
                <h3 className="lg:col-span-4 font-sans text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                  {pillar.title}
                </h3>
                <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]">
                  {pillar.summary}
                </p>
                <p className="lg:col-span-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {pillar.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
