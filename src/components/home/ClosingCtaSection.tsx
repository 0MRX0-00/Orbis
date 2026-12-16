import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { contactConfig } from "@/data/site";

export function ClosingCtaSection() {
  return (
    <section className="bg-[var(--ink-primary)] py-20 sm:py-24 lg:py-32 text-[var(--bg-canvas)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion)]">
                <span>[08]</span>
                <span>Start a Conversation</span>
              </span>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="font-sans text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--bg-canvas)]">
                Ready for a website that looks{" "}
                <span className="font-serif italic font-normal text-[var(--accent-vermilion)]">
                  sharp
                </span>{" "}
                and operations that run{" "}
                <span className="font-serif italic font-normal text-[var(--bg-surface)]">
                  quietly
                </span>
                ?
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--ink-dark-muted)]">
                Tell us what you are building or where manual handoffs are slowing your team down.
                We reply with a clear scope, realistic timeline, and direct next steps.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <Reveal delay={0.16} className="flex flex-wrap gap-3">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="bg-[var(--accent-vermilion)] border-[var(--accent-vermilion)] text-white hover:bg-[var(--bg-canvas)] hover:border-[var(--bg-canvas)] hover:text-[var(--ink-primary)]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/services"
                variant="secondary"
                size="lg"
                className="border-[var(--border-dark)] text-[var(--bg-canvas)] hover:bg-[var(--bg-dark-surface)] hover:border-[var(--bg-canvas)]"
              >
                <span>See Services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Reveal>
            <p className="font-mono text-xs text-[var(--ink-dark-muted)]">
              {contactConfig.availability} · {contactConfig.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
