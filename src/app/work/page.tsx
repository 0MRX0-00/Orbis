import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WorkCatalog } from "@/components/work/WorkCatalog";

export const metadata: Metadata = {
  title: "Work & Concept Studies",
  description:
    "Explore ORBiS Concept Studies across editorial web design and business automation architecture.",
};

export default function WorkPage() {
  return (
    <main id="main-content" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Editorial header */}
        <header className="max-w-3xl space-y-5 mb-12 sm:mb-16">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
                [01]
              </span>{" "}
              Selected Architecture
            </span>
            <Badge variant="concept">CONCEPT STUDIES</Badge>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--ink-primary)]">
            Websites and workflows built as{" "}
            <span className="font-serif italic font-normal">one system</span>.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)]">
            Every project below is an ORBiS{" "}
            <strong className="font-medium text-[var(--ink-primary)]">
              Concept Study
            </strong>
            —created in-house to demonstrate our design craft, front-end
            architecture, and business automation patterns without fabricated
            client claims or invented metrics.
          </p>
        </header>

        <Suspense
          fallback={
            <div className="py-12 font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              Loading concept studies…
            </div>
          }
        >
          <WorkCatalog />
        </Suspense>

        {/* Bottom CTA */}
        <section className="mt-20 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Start a conversation
            </p>
            <h2 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
              Have a website or workflow you want architected cleanly?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)]">
              Tell us what your team is building and where manual handoffs are
              slowing you down.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button href="/contact?service=Website+%2B+Automation" size="lg">
              Discuss a Project
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
