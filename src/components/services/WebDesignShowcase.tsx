"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { webDesignServices } from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function WebDesignShowcase() {
  const [selectedId, setSelectedId] = useState<string>(webDesignServices[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeService =
    webDesignServices.find((service) => service.id === selectedId) ??
    webDesignServices[0];

  const contactHref = `/contact?service=${encodeURIComponent(
    activeService.contactService
  )}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left column: Numbered editorial index of all 7 offerings */}
      <div
        role="tablist"
        aria-label="Web design service offerings"
        className="lg:col-span-5 flex flex-col border-t border-[var(--border-light)]"
      >
        {webDesignServices.map((service) => {
          const isSelected = service.id === activeService.id;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${service.id}`}
              id={`tab-${service.id}`}
              onClick={() => setSelectedId(service.id)}
              className={`group w-full text-left py-4 px-4 sm:px-5 border-b border-[var(--border-light)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-[-2px] ${
                isSelected
                  ? "bg-[var(--bg-elevated)] border-l-2 border-l-[var(--accent-vermilion)]"
                  : "bg-transparent hover:bg-[var(--bg-surface)]/60"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-3.5 min-w-0">
                  <span
                    className={`font-mono text-xs tracking-[0.08em] shrink-0 transition-colors ${
                      isSelected
                        ? "text-[var(--accent-vermilion-text)] font-medium"
                        : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {service.index}
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block text-base sm:text-lg font-medium tracking-[-0.015em] transition-colors ${
                        isSelected
                          ? "text-[var(--ink-primary)]"
                          : "text-[var(--ink-primary)]/85 group-hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {service.title}
                    </span>
                    <span className="block text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5 line-clamp-1">
                      {service.idealFor}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-200 ${
                    isSelected
                      ? "text-[var(--accent-vermilion)] translate-x-0.5 -translate-y-0.5"
                      : "text-[var(--ink-muted)] opacity-50 group-hover:opacity-100"
                  }`}
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: Selected offering specification card */}
      <div className="lg:col-span-7 lg:sticky lg:top-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            role="tabpanel"
            id={`panel-${activeService.id}`}
            aria-labelledby={`tab-${activeService.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgba(17,17,16,0.04)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[var(--border-light)]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-vermilion-text)]">
                  [{activeService.index}]
                </span>
                <Badge variant="default">Web Design</Badge>
              </div>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                Scope &amp; Deliverables
              </span>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[var(--ink-primary)] leading-[1.1]">
                  {activeService.title}
                </h3>
                <p className="mt-3 text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
                  {activeService.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-light)] p-4 sm:p-5">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                    Ideal Fit
                  </span>
                  <p className="mt-2 text-sm text-[var(--ink-primary)] leading-relaxed">
                    {activeService.idealFor}
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-light)] p-4 sm:p-5">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-pine)]">
                    Concrete Business Value
                  </span>
                  <p className="mt-2 text-sm text-[var(--ink-primary)] leading-relaxed">
                    {activeService.businessValue}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)] mb-3">
                  What&apos;s Included
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                    >
                      <span
                        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-pine)]/12 text-[var(--accent-pine)]"
                        aria-hidden="true"
                      >
                        <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[var(--border-light)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs font-mono text-[var(--ink-muted)]">
                  Pre-fills inquiry topic:{" "}
                  <span className="text-[var(--ink-primary)]">
                    {activeService.contactService}
                  </span>
                </p>
                <Button href={contactHref} variant="primary" size="md">
                  Inquire about {activeService.contactService}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
