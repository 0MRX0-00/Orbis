import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HeroOrbitalCanvas } from "./HeroOrbitalCanvas";
import { brand } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative border-b border-[var(--border-light)] bg-[var(--bg-canvas)] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: Editorial Headline + CTAs */}
          <div className="lg:col-span-6 space-y-7">
            <Reveal>
              <Badge variant="vermilion">{brand.tagline}</Badge>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)]">
                We make businesses look{" "}
                <span className="font-serif italic font-normal text-[var(--accent-vermilion-text)]">
                  better
                </span>
                . And work{" "}
                <span className="font-serif italic font-normal text-[var(--accent-pine)]">
                  smarter
                </span>
                .
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--ink-muted)]">
                {brand.shortDescription}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button href="/contact" variant="primary" size="lg">
                  <span>Let&apos;s Build Something</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/work" variant="secondary" size="lg">
                  <span>Explore Our Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-light)] pt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                <span>Custom Next.js Websites</span>
                <span aria-hidden="true">·</span>
                <span>CRM &amp; Workflow Automation</span>
                <span aria-hidden="true">·</span>
                <span>Owned Code &amp; Handoff</span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Orbital Studio Visual */}
          <div className="lg:col-span-6">
            <Reveal delay={0.14}>
              <HeroOrbitalCanvas />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
