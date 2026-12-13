"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { SERVICES } from "@/config/site";
import {
  openContactPortal,
  setUniverseState,
  useUniverseSelector,
} from "@/lib/universeStore";
import { RevealText } from "@/components/motion/RevealText";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function ServicesSection() {
  const activeServiceIndex = useUniverseSelector((s) => s.activeServiceIndex);

  const handleActivate = (idx: number) => {
    setUniverseState({ activeServiceIndex: idx });
  };

  return (
    <section
      id="services"
      aria-label="Studio Services"
      className="relative z-10 flex min-h-[100svh] flex-col justify-center bg-transparent px-6 py-24 text-[#e8eef5] md:px-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl space-y-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[#cbd5e1]/12 pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <span className="font-mono-label text-[11px] tracking-[0.24em] text-[#2d8b8f] uppercase">
              Capabilities — 3D Spatial Index
            </span>
            <RevealText
              text="WHAT WE ARCHITECT"
              className="font-display text-3xl leading-[1.02] font-extrabold tracking-tight text-[#e8eef5] md:text-5xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#94a3b8]">
            Hover, focus, or select any discipline to illuminate its 3D geometric
            artifact and launch a tailored project brief.
          </p>
        </div>

        {/* Spatial Typographic Strata — no repetitive card grid */}
        <div className="border-b border-[#cbd5e1]/12">
          {SERVICES.map((service, idx) => {
            const isActive = activeServiceIndex === idx;

            return (
              <div
                key={service.id}
                onMouseEnter={() => handleActivate(idx)}
                className={`group relative border-t border-[#cbd5e1]/12 transition-colors duration-300 ${
                  isActive ? "bg-[#0e1318]/80" : "bg-transparent hover:bg-[#0e1318]/40"
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ backgroundColor: service.accentHex }}
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onFocus={() => handleActivate(idx)}
                  onClick={() =>
                    handleActivate(isActive ? -1 : idx)
                  }
                  aria-expanded={isActive}
                  data-cursor="FOCUS"
                  className="flex w-full items-center justify-between gap-4 px-4 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] md:px-6 md:py-7"
                >
                  <div className="flex min-w-0 items-baseline gap-4 md:gap-8">
                    <span
                      className="font-mono-label shrink-0 text-xs tracking-[0.2em] transition-colors"
                      style={{
                        color: isActive ? service.accentHex : "#94a3b8",
                      }}
                    >
                      {service.index}
                    </span>

                    <h3
                      className={`font-display truncate text-xl font-bold tracking-tight transition-all duration-300 sm:text-2xl md:text-4xl ${
                        isActive
                          ? "translate-x-1 text-[#e8eef5]"
                          : "text-[#cbd5e1] group-hover:translate-x-1 group-hover:text-[#e8eef5]"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-4">
                    <span className="hidden font-mono-label text-[10px] tracking-[0.2em] text-[#94a3b8] uppercase md:inline-block">
                      {service.geometryType}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                        isActive
                          ? "border-[#38bdf8]/60 bg-[#161d24] text-[#38bdf8]"
                          : "border-[#cbd5e1]/20 text-[#94a3b8] group-hover:border-[#cbd5e1]/40 group-hover:text-[#e8eef5]"
                      }`}
                    >
                      {isActive ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 px-4 pb-7 pt-1 md:grid-cols-12 md:items-end md:px-6 md:pb-8">
                        <div className="space-y-3 md:col-span-7 md:pl-12">
                          <p className="font-mono-label text-xs tracking-[0.16em] text-[#38bdf8] uppercase">
                            {service.tagline}
                          </p>
                          <p className="max-w-2xl text-sm leading-relaxed text-[#cbd5e1] md:text-base">
                            {service.description}
                          </p>
                        </div>

                        <div className="flex flex-col items-start justify-between gap-4 md:col-span-5 md:items-end">
                          <div className="flex flex-wrap gap-2 md:justify-end">
                            {service.deliverables.map((item) => (
                              <span
                                key={item}
                                className="border border-[#cbd5e1]/15 bg-[#05070a] px-3 py-1 font-mono-label text-[11px] text-[#94a3b8]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>

                          <MagneticButton
                            onClick={() =>
                              openContactPortal(service.contactProjectType)
                            }
                            dataCursor="START"
                            className="inline-flex items-center gap-2 rounded-full border border-[#2d8b8f]/75 bg-[#05070a] px-5 py-2.5 font-mono-label text-[11px] font-medium tracking-[0.18em] text-[#e8eef5] uppercase transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
                          >
                            <span>Initiate Project</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#38bdf8]" />
                          </MagneticButton>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
