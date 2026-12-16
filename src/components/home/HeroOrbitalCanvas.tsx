"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Globe, Sparkles, Workflow } from "lucide-react";

type CanvasMode = "web" | "automation";

const AUTOMATION_NODES = [
  {
    id: "trigger",
    code: "01",
    label: "Web Inquiry",
    sublabel: "POST /api/contact",
    accent: "var(--accent-vermilion)",
  },
  {
    id: "logic",
    code: "02",
    label: "Qualify & Route",
    sublabel: "Scope + SLA check",
    accent: "var(--ink-primary)",
  },
  {
    id: "crm",
    code: "03",
    label: "CRM + Follow-up",
    sublabel: "Deal synced · Alert sent",
    accent: "var(--accent-pine)",
  },
] as const;

export function HeroOrbitalCanvas() {
  const [mode, setMode] = useState<CanvasMode>("web");
  const [activeNode, setActiveNode] = useState<number>(0);
  const [wireframeAligned, setWireframeAligned] = useState<boolean>(true);
  const prefersReducedMotion = useReducedMotion();

  const handleModeChange = (nextMode: CanvasMode) => {
    setMode(nextMode);
    if (nextMode === "web") {
      setWireframeAligned(true);
    }
  };

  return (
    <div className="relative rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-4 sm:p-6 shadow-[0_24px_60px_-36px_rgba(17,17,16,0.22)]">
      {/* Top Instrument Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-light)] pb-4">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          <span
            className="inline-block h-2 w-2 rounded-full bg-[var(--accent-vermilion)]"
            aria-hidden="true"
          />
          <span>Studio System Preview</span>
        </div>

        <div
          role="tablist"
          aria-label="Studio capability preview mode"
          className="inline-flex rounded-full border border-[var(--border-light)] bg-[var(--bg-canvas)] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "web"}
            onClick={() => handleModeChange("web")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
              mode === "web"
                ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <Globe className="h-3 w-3" aria-hidden="true" />
            <span>01 · Web Design</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "automation"}
            onClick={() => handleModeChange("automation")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
              mode === "automation"
                ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            }`}
          >
            <Workflow className="h-3 w-3" aria-hidden="true" />
            <span>02 · Automation Flow</span>
          </button>
        </div>
      </div>

      {/* Interactive Orbital Stage */}
      <div className="relative mt-5 overflow-hidden rounded-xl border border-[var(--border-light)] bg-[var(--bg-canvas)] p-5 sm:p-7 min-h-[320px] sm:min-h-[350px] flex flex-col justify-between">
        {/* Concentric Hairline Orbital Rings */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 520 360"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="260"
            cy="180"
            r="156"
            stroke="rgba(17,17,16,0.08)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle
            cx="260"
            cy="180"
            r="112"
            stroke="rgba(17,17,16,0.11)"
            strokeWidth="1"
          />
          <circle
            cx="260"
            cy="180"
            r="68"
            stroke="rgba(217,72,38,0.22)"
            strokeWidth="1"
          />
          {/* Crosshair ticks */}
          <line x1="260" y1="12" x2="260" y2="28" stroke="rgba(17,17,16,0.18)" strokeWidth="1" />
          <line x1="260" y1="332" x2="260" y2="348" stroke="rgba(17,17,16,0.18)" strokeWidth="1" />
          <line x1="88" y1="180" x2="104" y2="180" stroke="rgba(17,17,16,0.18)" strokeWidth="1" />
          <line x1="416" y1="180" x2="432" y2="180" stroke="rgba(17,17,16,0.18)" strokeWidth="1" />

          {/* Orbital dot */}
          {prefersReducedMotion ? (
            <circle cx="372" cy="180" r="4" fill="#D94826" />
          ) : (
            <motion.circle
              cx="372"
              cy="180"
              r="4"
              fill="#D94826"
              animate={{
                rotate: mode === "web" ? 0 : 120,
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "260px 180px" }}
            />
          )}
        </svg>

        {mode === "web" ? (
          <div className="relative z-10 flex flex-1 flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                Editorial Grid · 12-Col Alignment
              </span>
              <button
                type="button"
                onClick={() => setWireframeAligned((prev) => !prev)}
                className="rounded-full border border-[var(--border-light)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
              >
                {wireframeAligned ? "Inspect Grid" : "Snap Alignment"}
              </button>
            </div>

            {/* Crisp Editorial Wireframe Composition */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: wireframeAligned ? 0 : -3,
                      scale: wireframeAligned ? 1 : 0.985,
                    }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-elevated)] p-4 shadow-sm"
            >
              {/* Browser Top Chrome */}
              <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--ink-primary)]/25" />
                  <span className="h-2 w-2 rounded-full bg-[var(--ink-primary)]/25" />
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-vermilion)]" />
                </div>
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  orbis.studio/layout
                </span>
              </div>

              {/* Asymmetric Typographic Grid */}
              <div className="mt-4 grid grid-cols-12 gap-3 items-start">
                <div className="col-span-7 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                    <Sparkles className="h-2.5 w-2.5 text-[var(--accent-vermilion)]" aria-hidden="true" />
                    <span>Typography First</span>
                  </div>
                  <div className="space-y-1.5">
                    <div
                      className={`h-3 rounded-sm bg-[var(--ink-primary)] transition-all duration-300 ${
                        wireframeAligned ? "w-11/12" : "w-9/12"
                      }`}
                    />
                    <div
                      className={`h-3 rounded-sm bg-[var(--ink-primary)]/80 transition-all duration-300 ${
                        wireframeAligned ? "w-8/12" : "w-10/12"
                      }`}
                    />
                  </div>
                  <p className="pt-1 font-serif italic text-sm text-[var(--ink-muted)]">
                    Bespoke hierarchy, semantic markup, sub-second response.
                  </p>
                </div>

                <div className="col-span-5 space-y-2 rounded-md border border-[var(--border-light)] bg-[var(--bg-canvas)] p-2.5">
                  <div className="h-10 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-light)] flex items-center justify-center">
                    <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      Visual Frame
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="h-2 w-12 rounded-sm bg-[var(--ink-primary)]/25" />
                    <span className="h-4 w-4 rounded-full bg-[var(--accent-vermilion)]" />
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span className="font-mono text-[11px]">Next.js · TypeScript · WCAG AA</span>
              <span className="font-mono text-[11px] text-[var(--accent-pine)]">
                Ready for intake
              </span>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-1 flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                Live Pipeline · Click a node
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--accent-pine)]">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>Idempotent</span>
              </span>
            </div>

            {/* 3-Node SVG / Interactive Diagram */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {AUTOMATION_NODES.map((node, idx) => {
                  const isSelected = activeNode === idx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNode(idx)}
                      onMouseEnter={() => setActiveNode(idx)}
                      className={`group relative rounded-lg border p-3 text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-[var(--ink-primary)] bg-[var(--bg-elevated)] shadow-sm"
                          : "border-[var(--border-light)] bg-[var(--bg-elevated)]/70 hover:border-[var(--ink-primary)]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                          {node.code}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: node.accent }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-2 font-sans text-sm font-medium text-[var(--ink-primary)]">
                        {node.label}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                        {node.sublabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* SVG Pulse Connector */}
              <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-[var(--ink-muted)]">
                    Active step:{" "}
                    <strong className="font-medium text-[var(--ink-primary)]">
                      {AUTOMATION_NODES[activeNode].label}
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--accent-vermilion-text)]">
                    <span>{AUTOMATION_NODES[activeNode].sublabel}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
                <svg
                  className="mt-2 h-3 w-full"
                  viewBox="0 0 360 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    x1="6"
                    y1="6"
                    x2="354"
                    y2="6"
                    stroke="rgba(17,17,16,0.16)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle cx="6" cy="6" r="3" fill="#D94826" />
                  <circle cx="180" cy="6" r="3" fill="#111110" />
                  <circle cx="354" cy="6" r="3" fill="#1F5C4A" />
                  {!prefersReducedMotion && (
                    <motion.circle
                      cy="6"
                      r="3.5"
                      fill="#D94826"
                      initial={{ cx: 6 }}
                      animate={{ cx: [6, 180, 354] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </svg>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span className="font-mono text-[11px]">Webhooks · CRM · Email</span>
              <span className="font-mono text-[11px] text-[var(--accent-vermilion-text)]">
                Zero manual entry
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
