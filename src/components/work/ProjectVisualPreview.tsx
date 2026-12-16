import React from "react";
import type { Project } from "@/data/projects";

export interface ProjectVisualPreviewProps {
  project: Project;
  className?: string;
}

export function ProjectVisualPreview({
  project,
  className = "",
}: ProjectVisualPreviewProps) {
  const { surface, accent, ink } = project.visualTheme;
  const isDarkSurface = surface.toLowerCase() === "#1a1a18";
  const borderSubtle = isDarkSurface
    ? "rgba(244, 241, 234, 0.14)"
    : "rgba(17, 17, 16, 0.14)";
  const mutedInk = isDarkSurface
    ? "rgba(244, 241, 234, 0.62)"
    : "rgba(17, 17, 16, 0.58)";

  return (
    <div
      className={`relative overflow-hidden rounded-xl border select-none ${className}`}
      style={{
        backgroundColor: surface,
        color: ink,
        borderColor: borderSubtle,
      }}
      aria-hidden="true"
    >
      {/* Top chrome bar */}
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b font-mono text-[10px] tracking-[0.08em] uppercase"
        style={{ borderColor: borderSubtle, color: mutedInk }}
      >
        <div className="flex items-center gap-1.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span
            className="h-2 w-2 rounded-full opacity-35"
            style={{ backgroundColor: ink }}
          />
          <span
            className="h-2 w-2 rounded-full opacity-20"
            style={{ backgroundColor: ink }}
          />
        </div>

        <span>
          {project.category === "Web Design"
            ? `${project.slug}.concept`
            : `pipeline://${project.workflowId ?? project.slug}`}
        </span>
      </div>

      {/* Bespoke composition per study */}
      <div className="p-5 sm:p-6">
        {project.slug === "kestrel-architecture" && (
          <KestrelPreview
            ink={ink}
            accent={accent}
            mutedInk={mutedInk}
            borderSubtle={borderSubtle}
          />
        )}
        {project.slug === "verve-roasters" && (
          <VervePreview
            ink={ink}
            accent={accent}
            mutedInk={mutedInk}
            borderSubtle={borderSubtle}
          />
        )}
        {project.slug === "solstice-health" && (
          <SolsticePreview
            ink={ink}
            accent={accent}
            mutedInk={mutedInk}
            borderSubtle={borderSubtle}
          />
        )}
        {project.slug === "inbound-lead-engine" && (
          <InboundLeadPreview
            ink={ink}
            accent={accent}
            mutedInk={mutedInk}
            borderSubtle={borderSubtle}
          />
        )}
        {project.slug === "zero-touch-booking-desk" && (
          <BookingDeskPreview
            ink={ink}
            accent={accent}
            mutedInk={mutedInk}
            borderSubtle={borderSubtle}
          />
        )}
        {project.slug === "ops-pulse-reporting" && (
          <OpsPulsePreview
            ink={ink}
            accent={accent}
            mutedInk={mutedInk}
            borderSubtle={borderSubtle}
          />
        )}
      </div>
    </div>
  );
}

interface ThemeVars {
  ink: string;
  accent: string;
  mutedInk: string;
  borderSubtle: string;
}

function KestrelPreview({ ink, accent, mutedInk, borderSubtle }: ThemeVars) {
  return (
    <div className="grid grid-cols-12 gap-4 items-stretch min-h-[190px]">
      <div
        className="col-span-7 flex flex-col justify-between pr-3 border-r"
        style={{ borderColor: borderSubtle }}
      >
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em]">
          <span style={{ color: mutedInk }}>INDEX 01—04</span>
          <span style={{ color: accent }}>RESIDENTIAL / CIVIC</span>
        </div>

        <div className="my-3">
          <div className="font-serif italic text-2xl sm:text-3xl leading-[0.98] tracking-tight">
            Spatial Studies
          </div>
          <div
            className="mt-1.5 font-sans text-[11px] leading-snug max-w-[26ch]"
            style={{ color: mutedInk }}
          >
            Timber, stone, and daylighting studies with structured project scope intake.
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: borderSubtle }}>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em]" style={{ color: mutedInk }}>
            CONSULTATION INTAKE
          </span>
          <span
            className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-white"
            style={{ backgroundColor: accent }}
          >
            Begin Brief →
          </span>
        </div>
      </div>

      {/* Architectural elevation SVG */}
      <div className="col-span-5 flex flex-col justify-between">
        <svg
          viewBox="0 0 160 128"
          className="w-full h-full rounded border"
          style={{ borderColor: borderSubtle }}
        >
          <line x1="16" y1="106" x2="144" y2="106" stroke={ink} strokeWidth="1" opacity="0.5" />
          <rect x="26" y="42" width="66" height="64" fill="none" stroke={ink} strokeWidth="1.2" />
          <rect x="74" y="24" width="60" height="82" fill="none" stroke={ink} strokeWidth="1.2" />
          <line x1="26" y1="62" x2="92" y2="62" stroke={ink} strokeWidth="0.8" opacity="0.4" />
          <rect x="42" y="72" width="18" height="34" fill={accent} opacity="0.85" />
          <rect x="92" y="40" width="26" height="24" fill="none" stroke={accent} strokeWidth="1.2" />
          <line x1="16" y1="24" x2="144" y2="24" stroke={ink} strokeWidth="0.6" strokeDasharray="3 3" opacity="0.35" />
        </svg>
        <div
          className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.08em]"
          style={{ color: mutedInk }}
        >
          <span>N 47°36&apos;</span>
          <span>ELEV. A—02</span>
        </div>
      </div>
    </div>
  );
}

function VervePreview({ ink, accent, mutedInk, borderSubtle }: ThemeVars) {
  return (
    <div className="flex flex-col justify-between gap-4 min-h-[190px]">
      <div className="flex items-center justify-between pb-2.5 border-b" style={{ borderColor: borderSubtle }}>
        <span className="font-serif italic text-xl tracking-tight">Verve Roasters</span>
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em]">
          <span style={{ color: ink }}>Retail</span>
          <span style={{ color: mutedInk }}>/</span>
          <span style={{ color: accent }}>Wholesale</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div
          className="rounded-lg border p-3 flex flex-col justify-between gap-2"
          style={{ borderColor: borderSubtle }}
        >
          <div className="flex items-center justify-between font-mono text-[9px] uppercase" style={{ color: mutedInk }}>
            <span>SINGLE ORIGIN</span>
            <span style={{ color: accent }}>250G</span>
          </div>
          <div className="font-sans text-xs font-medium">Ethiopia Yirgacheffe</div>
          {/* Roast meter */}
          <div className="flex items-center gap-1 pt-1">
            <span className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-1.5 flex-1 rounded-full opacity-20" style={{ backgroundColor: ink }} />
            <span className="h-1.5 flex-1 rounded-full opacity-20" style={{ backgroundColor: ink }} />
          </div>
        </div>

        <div
          className="rounded-lg border p-3 flex flex-col justify-between gap-2"
          style={{ borderColor: accent }}
        >
          <div className="flex items-center justify-between font-mono text-[9px] uppercase" style={{ color: accent }}>
            <span>B2B PROGRAM</span>
            <span>AUTO-KIT</span>
          </div>
          <div className="font-sans text-xs font-medium">Cafe Partner Intake</div>
          <div className="font-mono text-[9px]" style={{ color: mutedInk }}>
            Triggers sample dispatch
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.08em]" style={{ color: mutedInk }}>
        <span>WASHED · BERGAMOT · JASMiNE</span>
        <span style={{ color: ink }}>SUBSCRIPTION READY</span>
      </div>
    </div>
  );
}

function SolsticePreview({ ink, accent, mutedInk, borderSubtle }: ThemeVars) {
  return (
    <div className="flex flex-col justify-between gap-4 min-h-[190px]">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[9px] uppercase tracking-[0.12em]" style={{ color: accent }}>
            PATIENT PORTAL · WCAG AA
          </div>
          <div className="font-sans text-base font-medium tracking-tight mt-0.5">
            Calm, guided care triage
          </div>
        </div>
        <span
          className="rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-white"
          style={{ backgroundColor: accent }}
        >
          Book Visit
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "Primary Care", meta: "Same-week" },
          { label: "Diagnostics", meta: "Lab routing" },
          { label: "Telehealth", meta: "Video intake" },
        ].map((item, idx) => (
          <div
            key={item.label}
            className="rounded-lg border p-2.5 flex flex-col justify-between gap-2"
            style={{
              borderColor: idx === 0 ? accent : borderSubtle,
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: idx === 0 ? accent : ink, opacity: idx === 0 ? 1 : 0.25 }}
            />
            <div>
              <div className="font-sans text-[11px] font-medium leading-tight">{item.label}</div>
              <div className="font-mono text-[9px] mt-0.5" style={{ color: mutedInk }}>
                {item.meta}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className="flex items-center justify-between rounded-md border px-3 py-2 font-mono text-[9px]"
        style={{ borderColor: borderSubtle, color: mutedInk }}
      >
        <span>NEXT AVAILABLE: THU 10:30 AM</span>
        <span style={{ color: accent }}>COORDINATOR ASSIGNED</span>
      </div>
    </div>
  );
}

function InboundLeadPreview({ ink, accent, mutedInk, borderSubtle }: ThemeVars) {
  return (
    <div className="flex flex-col justify-between gap-4 min-h-[190px]">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em]">
        <span style={{ color: mutedInk }}>EVENT: WEBSITE FORM SUBMITTED</span>
        <span style={{ color: accent }}>SLA &lt; 15M</span>
      </div>

      {/* Node schematic */}
      <div className="grid grid-cols-3 gap-2.5 items-center">
        {[
          { role: "TRIGGER", title: "Web Inquiry", sub: "Schema OK" },
          { role: "LOGIC", title: "Score & Route", sub: "Fit: High" },
          { role: "ACTION", title: "CRM + Alert", sub: "Deal #4821" },
        ].map((node, i) => (
          <div
            key={node.title}
            className="relative rounded-lg border p-2.5"
            style={{ borderColor: i === 1 ? accent : borderSubtle }}
          >
            <div className="font-mono text-[8px] uppercase tracking-[0.1em]" style={{ color: accent }}>
              {node.role}
            </div>
            <div className="font-sans text-xs font-medium mt-1">{node.title}</div>
            <div className="font-mono text-[9px] mt-1" style={{ color: mutedInk }}>
              {node.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Mini payload preview */}
      <div
        className="rounded-md border px-3 py-2 font-mono text-[10px] flex items-center justify-between"
        style={{ borderColor: borderSubtle, color: mutedInk }}
      >
        <span>
          {`{ qualified: `}
          <span style={{ color: accent }}>true</span>
          {`, owner: "Solutions Lead" }`}
        </span>
        <span style={{ color: ink }}>200 OK</span>
      </div>
    </div>
  );
}

function BookingDeskPreview({ ink, accent, mutedInk, borderSubtle }: ThemeVars) {
  return (
    <div className="flex flex-col justify-between gap-4 min-h-[190px]">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em]">
        <span style={{ color: mutedInk }}>CALENDAR WEBHOOK · UTC SYNC</span>
        <span style={{ color: accent }}>ZERO-TOUCH</span>
      </div>

      <div className="space-y-2">
        {[
          { step: "01", label: "Slot Confirmed", status: "TZ Normalized", active: false },
          { step: "02", label: "Attach Intake Brief", status: "CRM Updated", active: true },
          { step: "03", label: "24h Reminder Queued", status: "Email + Cal", active: false },
        ].map((row) => (
          <div
            key={row.step}
            className="flex items-center justify-between rounded-lg border px-3 py-2"
            style={{ borderColor: row.active ? accent : borderSubtle }}
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[9px]" style={{ color: accent }}>
                {row.step}
              </span>
              <span className="font-sans text-xs font-medium">{row.label}</span>
            </div>
            <span className="font-mono text-[9px]" style={{ color: row.active ? accent : mutedInk }}>
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px]" style={{ color: mutedInk }}>
        <span>MEETING BRIEF READY</span>
        <span style={{ color: ink }}>NO MANUAL HANDOFF</span>
      </div>
    </div>
  );
}

function OpsPulsePreview({ ink, accent, mutedInk, borderSubtle }: ThemeVars) {
  const bars = [34, 52, 44, 68, 58, 82, 74];
  return (
    <div className="flex flex-col justify-between gap-4 min-h-[190px]">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em]">
        <span style={{ color: mutedInk }}>CRON: MON 08:00</span>
        <span style={{ color: accent }}>3 SOURCES SYNCED</span>
      </div>

      {/* Mini sparkline bar chart */}
      <div
        className="rounded-lg border p-3 flex items-end justify-between gap-2 h-24"
        style={{ borderColor: borderSubtle }}
      >
        {bars.map((height, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
            <div
              className="w-full rounded-sm"
              style={{
                height: `${height}%`,
                backgroundColor: idx === bars.length - 1 ? accent : ink,
                opacity: idx === bars.length - 1 ? 1 : 0.28,
              }}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 font-mono text-[9px]" style={{ color: mutedInk }}>
        <div className="rounded border px-2 py-1" style={{ borderColor: borderSubtle }}>
          WEBFORMS
        </div>
        <div className="rounded border px-2 py-1" style={{ borderColor: borderSubtle }}>
          CRM STAGES
        </div>
        <div
          className="rounded border px-2 py-1"
          style={{ borderColor: accent, color: ink }}
        >
          HTML DIGEST
        </div>
      </div>
    </div>
  );
}
