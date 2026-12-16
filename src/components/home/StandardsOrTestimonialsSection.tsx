import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { studioStandards, testimonials } from "@/data/site";

export function StandardsOrTestimonialsSection() {
  const hasTestimonials = testimonials.length > 0;

  if (hasTestimonials) {
    return (
      <section className="border-b border-[var(--border-light)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="07"
            label="Client Perspectives"
            title="Verified feedback from teams we have partnered with."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {testimonials.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-7">
                  <p className="font-serif text-xl sm:text-2xl leading-snug text-[var(--ink-primary)]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-6 border-t border-[var(--border-light)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
                    <span className="font-medium text-[var(--ink-primary)]">{item.author}</span>
                    {" · "}
                    <span>
                      {item.role}, {item.company}
                    </span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              index="07"
              label="Studio Standards"
              title="Operating principles before social proof."
              description="We do not publish fabricated quotes or inflated metrics. Until client engagements are cleared for public case studies, here is the standard every build is held to."
            />
          </div>

          <div className="lg:col-span-7 border-t border-[var(--border-light)]">
            {studioStandards.map((standard, idx) => (
              <Reveal key={standard.index} delay={idx * 0.06}>
                <div className="grid grid-cols-1 gap-2 border-b border-[var(--border-light)] py-6 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-pine)] pt-1">
                    [{standard.index}]
                  </div>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-sans text-lg sm:text-xl font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                      {standard.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                      {standard.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
