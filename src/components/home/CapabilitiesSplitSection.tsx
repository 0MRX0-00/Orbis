"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Layers, Workflow } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { automationWorkflows, webDesignServices } from "@/data/services";

export function CapabilitiesSplitSection() {
  const [selectedWorkflowIndex, setSelectedWorkflowIndex] = useState(0);
  const previewWorkflow = automationWorkflows[selectedWorkflowIndex] ?? automationWorkflows[0];
  const featuredWeb = webDesignServices.slice(0, 4);

  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          label="Core Capabilities"
          title="Two disciplines, architected as one system."
          description="We build both the customer-facing web experience and the operational automation behind it—so nothing falls into the gap between design and ops."
        />

        {/* Interactive Light / Dark Split */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-light)] lg:grid-cols-2">
          {/* Left Panel: Light — Web Design */}
          <Reveal className="flex flex-col justify-between bg-[var(--bg-elevated)] p-7 sm:p-10 border-b border-[var(--border-light)] lg:border-b-0 lg:border-r">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion-text)]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>01 · Web Design</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  7 Service Tracks
                </span>
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                High-craft websites built for clarity and conversion.
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                From service firms to product startups and specialty storefronts, every site is
                designed from scratch with clean Next.js code, accessible typography, and fast loads.
              </p>

              <ul className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)]">
                {featuredWeb.map((service) => (
                  <li
                    key={service.id}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[var(--accent-vermilion-text)]">
                        {service.index}
                      </span>
                      <span className="font-medium text-[var(--ink-primary)]">
                        {service.title}
                      </span>
                    </div>
                    <span className="hidden sm:inline font-mono text-[11px] text-[var(--ink-muted)]">
                      {service.contactService}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <Button href="/services#web-design" variant="primary" size="md">
                <span>Explore Web Design</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                Responsive · SEO-ready · Accessible
              </span>
            </div>
          </Reveal>

          {/* Right Panel: Dark — Business Automation */}
          <Reveal
            delay={0.08}
            className="flex flex-col justify-between bg-[var(--ink-primary)] p-7 sm:p-10 text-[var(--bg-canvas)]"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion)]">
                  <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>02 · Business Automation</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-dark-muted)]">
                  8 Workflow Blueprints
                </span>
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--bg-canvas)]">
                Connected workflows that eliminate manual busywork.
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-dark-muted)]">
                Turn form submissions, bookings, and customer updates into reliable automated
                pipelines—complete with validation, CRM sync, and clear team alerts.
              </p>

              {/* Interactive Mini Workflow Preview */}
              <div className="rounded-xl border border-[var(--border-dark)] bg-[var(--bg-dark-surface)] p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dark-muted)]">
                    Interactive Flow Preview
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {automationWorkflows.slice(0, 3).map((wf, idx) => (
                      <button
                        key={wf.id}
                        type="button"
                        onClick={() => setSelectedWorkflowIndex(idx)}
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                          selectedWorkflowIndex === idx
                            ? "bg-[var(--accent-vermilion)] text-white"
                            : "border border-[var(--border-dark)] text-[var(--ink-dark-muted)] hover:text-[var(--bg-canvas)]"
                        }`}
                      >
                        {wf.index} · {wf.category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-sm font-medium text-[var(--bg-canvas)]">
                  {previewWorkflow.title}
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {previewWorkflow.nodes.slice(0, 3).map((node) => (
                    <div
                      key={node.id}
                      className="rounded-lg border border-[var(--border-dark)] bg-[var(--ink-primary)] p-2.5"
                    >
                      <div className="font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--accent-vermilion)]">
                        {node.role}
                      </div>
                      <div className="mt-1 text-xs font-medium text-[var(--bg-canvas)]">
                        {node.label}
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-[var(--ink-dark-muted)]">
                        <Check className="h-2.5 w-2.5 text-[var(--accent-pine)]" aria-hidden="true" />
                        <span>{node.statusText}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <Button
                href="/services#automation"
                variant="secondary"
                size="md"
                className="border-[var(--border-dark)] text-[var(--bg-canvas)] hover:bg-[var(--bg-dark-surface)] hover:border-[var(--bg-canvas)]"
              >
                <span>Explore Automation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="font-mono text-[11px] text-[var(--ink-dark-muted)]">
                REST · Webhooks · CRM · Email
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
