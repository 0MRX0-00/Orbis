import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/site";

export function ProcessSection() {
  return (
    <section className="border-b border-[var(--border-dark)] bg-[var(--ink-primary)] py-20 sm:py-24 lg:py-28 text-[var(--bg-canvas)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          label="Our Working Process"
          title="Four structured stages from audit to documented handoff."
          description="Every engagement follows a transparent sequence so you always know what is being designed, built, and tested."
          theme="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, idx) => (
            <Reveal key={step.index} delay={idx * 0.07}>
              <div className="relative flex h-full flex-col justify-between rounded-xl border border-[var(--border-dark)] bg-[var(--bg-dark-surface)] p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--border-dark)] pb-3">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion)]">
                      Stage {step.index}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-dark-muted)]">
                      {step.phase}
                    </span>
                  </div>

                  <h3 className="font-sans text-xl font-medium tracking-[-0.02em] text-[var(--bg-canvas)]">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--ink-dark-muted)]">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-dark)] pt-4">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dark-muted)]">
                    Deliverable
                  </span>
                  <span className="mt-1 block text-xs font-medium text-[var(--bg-canvas)]">
                    {step.deliverable}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
