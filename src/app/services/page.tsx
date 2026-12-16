import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WebDesignShowcase } from "@/components/services/WebDesignShowcase";
import { WorkflowVisualizer } from "@/components/services/WorkflowVisualizer";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom web design and practical business automation systems built by ORBiS—from business and startup websites to connected CRM, booking, and reporting workflows.",
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="min-h-screen">
      {/* Editorial Hero Intro */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <Reveal>
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="vermilion">Capabilities</Badge>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                Web Design &amp; Business Automation
              </span>
            </div>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.75rem] font-medium tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)]">
              Websites built to earn trust.{" "}
              <span className="font-serif italic font-normal text-[var(--accent-vermilion-text)]">
                Workflows
              </span>{" "}
              built to remove busywork.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--ink-muted)] leading-relaxed max-w-2xl">
              We pair editorial front-end craft with grounded operational
              automation—so your site communicates clearly and every inquiry,
              booking, and record lands where it belongs.
            </p>

            {/* Quick Anchor Links */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Button href="#web-design" variant="secondary" size="md">
                01 · Web Design (7)
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button href="#business-automation" variant="secondary" size="md">
                02 · Business Automation (8)
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 01: Web Design */}
      <section
        id="web-design"
        className="scroll-mt-24 py-16 sm:py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto border-t border-[var(--border-light)]"
      >
        <Reveal>
          <SectionHeader
            index="01"
            label="Web Design"
            title="Seven focused ways we design and ship for the web."
            description="Select any offering below to inspect who it is built for, the business outcome it targets, and what is included in delivery."
          />
        </Reveal>

        <div className="mt-10 sm:mt-14">
          <WebDesignShowcase />
        </div>
      </section>

      {/* Section 02: Business Automation */}
      <section
        id="business-automation"
        className="scroll-mt-24 py-16 sm:py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto border-t border-[var(--border-light)]"
      >
        <Reveal>
          <SectionHeader
            index="02"
            label="Business Automation"
            title="Practical, inspectable workflows—not black-box theater."
            description="Explore eight real-world automation patterns. Click Simulate Flow to watch data move from trigger to logic to action, or inspect any node payload."
          />
        </Reveal>

        <div className="mt-10 sm:mt-14">
          <WorkflowVisualizer />
        </div>
      </section>

      {/* Closing Project Enquiry CTA Band */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <Reveal>
          <div className="rounded-3xl bg-[var(--ink-primary)] text-[var(--bg-canvas)] border border-[var(--border-dark)] p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion)]">
                  [03] · Start a Project
                </span>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.1]">
                  Need a sharp website, a connected workflow, or both?
                </h2>
                <p className="text-base sm:text-lg text-[var(--ink-dark-muted)] max-w-2xl leading-relaxed">
                  Tell us what you are building or where manual handoffs are
                  slowing your team down. We will reply with a clear scope and
                  practical next steps.
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  className="!bg-[var(--bg-canvas)] !text-[var(--ink-primary)] !border-[var(--bg-canvas)] hover:!bg-[var(--accent-vermilion)] hover:!text-white hover:!border-[var(--accent-vermilion)]"
                >
                  Start a Project Inquiry
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
