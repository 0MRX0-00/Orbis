import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { brand } from "@/data/site";

export function BrandIntroSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--bg-surface)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* 4-Col Index & Label */}
          <div className="lg:col-span-4">
            <Reveal>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
                  [01]
                </span>
                <span>Studio Manifesto</span>
              </div>
              <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--ink-muted)] max-w-xs">
                Design without systems leaves leads stranded. Systems without design fail to earn trust.
              </p>
            </Reveal>
          </div>

          {/* 8-Col Editorial Manifesto */}
          <div className="lg:col-span-8 space-y-6">
            <Reveal delay={0.08}>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-[-0.025em] leading-[1.12] text-[var(--ink-primary)]">
                {brand.philosophy}
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 text-base leading-relaxed text-[var(--ink-muted)]">
                <p>
                  Most businesses end up with a disconnected setup: a template website that looks
                  like everyone else, and a trail of manual spreadsheets, missed follow-ups, and
                  copy-pasted form entries behind it.
                </p>
                <p>
                  ORBiS pairs editorial web design with dependable business automation—so every
                  page earns credibility and every inquiry moves cleanly into your CRM, calendar,
                  and team workflow.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[var(--ink-primary)] hover:text-[var(--accent-vermilion-text)] transition-colors"
                >
                  <span>Read how ORBiS works</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
