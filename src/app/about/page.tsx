import React from "react";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { brand, studioStandards } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "ORBiS is a web design and business automation studio uniting editorial interfaces with dependable operational workflows.",
};

const BELIEFS = [
  {
    index: "01",
    title: "Clarity outperforms spectacle",
    body: "Visitors decide whether they trust a business within seconds. Calm typography, honest copy, and clear navigation outperform bloated animations every time.",
  },
  {
    index: "02",
    title: "A website is an operational system",
    body: "Forms, booking links, and service pages should never end in a dead inbox. Every public touchpoint should connect cleanly to the tools your team works in.",
  },
  {
    index: "03",
    title: "Ownership belongs to the client",
    body: "You should never be locked into proprietary page builders or opaque automation accounts. We ship clean repositories, documented triggers, and straightforward handoffs.",
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content">
      {/* Hero / Who We Are */}
      <section className="border-b border-[var(--border-light)] bg-[var(--bg-canvas)] pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-6">
              <Reveal>
                <Badge variant="vermilion">About {brand.name}</Badge>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--ink-primary)]">
                  An independent studio uniting{" "}
                  <span className="font-serif italic font-normal text-[var(--accent-vermilion-text)]">
                    web craft
                  </span>{" "}
                  and{" "}
                  <span className="font-serif italic font-normal text-[var(--accent-pine)]">
                    operational systems
                  </span>
                  .
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--ink-muted)]">
                  ORBiS is a focused web design and business automation studio. We partner with
                  service firms, growing companies, and product teams to build websites that earn
                  trust and workflows that remove repetitive manual work.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <Reveal delay={0.16}>
                <div className="rounded-xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-5 space-y-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Studio Philosophy
                  </span>
                  <p className="font-serif italic text-2xl leading-snug text-[var(--ink-primary)]">
                    &ldquo;{brand.philosophy}&rdquo;
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="border-b border-[var(--border-light)] bg-[var(--bg-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            label="What We Believe"
            title="Three principles behind every website and workflow."
          />

          <div className="mt-12 border-t border-[var(--border-light)]">
            {BELIEFS.map((belief, idx) => (
              <Reveal key={belief.index} delay={idx * 0.06}>
                <div className="grid grid-cols-1 gap-4 border-b border-[var(--border-light)] py-8 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-1 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion-text)] pt-1">
                    [{belief.index}]
                  </div>
                  <h2 className="lg:col-span-4 font-sans text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                    {belief.title}
                  </h2>
                  <p className="lg:col-span-7 text-base leading-relaxed text-[var(--ink-muted)]">
                    {belief.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-[var(--border-dark)] bg-[var(--ink-primary)] py-20 sm:py-24 text-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark-surface)] p-7 sm:p-9 space-y-4">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion)]">
                  [02] Our Mission
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
                  Make high-craft web presence and clean operations accessible together.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-dark-muted)]">
                  Businesses should not have to coordinate separate design agencies and automation
                  contractors just to get a cohesive website and a reliable lead pipeline. Our
                  mission is to deliver both as one unified, maintainable build.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-dark-surface)] p-7 sm:p-9 space-y-4">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-pine)]">
                  [03] Our Vision
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
                  Digital infrastructure that feels effortless to use and calm to operate.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-dark-muted)]">
                  We envision a web where small and mid-sized teams run with the same speed and
                  polish as top-tier organizations—without enterprise bloat, fragile spreadsheets,
                  or noisy dashboards.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Unified Approach: Design + Automation */}
      <section className="border-b border-[var(--border-light)] bg-[var(--bg-canvas)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeader
                index="04"
                label="Our Unified Approach"
                title="Why we pair web design with business automation."
                description="A great first impression is wasted if inquiries sit unanswered. Strong automation is wasted if visitors leave before inquiring."
              />
              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/services" variant="primary" size="md">
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/work" variant="secondary" size="md">
                  <span>View Concept Studies</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6 space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-vermilion-text)]">
                    Front-of-House
                  </span>
                  <h3 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
                    Editorial Web Design
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    Custom Next.js interfaces structured around your buyer&apos;s questions, clear
                    service hierarchy, responsive layouts, and accessible contrast.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="h-full rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6 space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-pine)]">
                    Back-of-House
                  </span>
                  <h3 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
                    Connected Automation
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    Validated webhooks, CRM deal creation, instant prospect follow-ups, and
                    calendar routing designed with clear logging and zero silent failures.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment to Quality */}
      <section className="border-b border-[var(--border-light)] bg-[var(--bg-surface)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            label="Commitment to Quality"
            title="The baseline we ship on every engagement."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {studioStandards.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6 sm:p-7 space-y-2.5">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-pine)]">
                    [{item.index}]
                  </span>
                  <h3 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[var(--ink-primary)] py-16 sm:py-20 text-[var(--bg-canvas)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
              Have a website or workflow in mind?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-dark-muted)]">
              Share your scope and we will respond with a straightforward plan.
            </p>
          </div>
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="self-start sm:self-auto bg-[var(--accent-vermilion)] border-[var(--accent-vermilion)] text-white hover:bg-[var(--bg-canvas)] hover:border-[var(--bg-canvas)] hover:text-[var(--ink-primary)]"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </main>
  );
}
