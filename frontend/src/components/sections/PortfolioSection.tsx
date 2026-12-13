"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_WORLDS } from "@/config/site";
import { setUniverseState, useUniverseSelector } from "@/lib/universeStore";
import { RevealText } from "@/components/motion/RevealText";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function PortfolioSection() {
  const activeWorldIndex = useUniverseSelector((s) => s.activeWorldIndex);
  const activeSection = useUniverseSelector((s) => s.activeSection);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = PORTFOLIO_WORLDS.length;
  const safeIndex =
    total > 0 ? ((activeWorldIndex % total) + total) % total : 0;
  const activeWorld = PORTFOLIO_WORLDS[safeIndex];

  const selectWorld = (nextIndex: number) => {
    if (total === 0) return;
    const normalized = ((nextIndex % total) + total) % total;
    setUniverseState({ activeWorldIndex: normalized });
  };

  useEffect(() => {
    if (activeSection !== "work" || total === 0) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setUniverseState({
          activeWorldIndex: (activeWorldIndex + 1) % total,
        });
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setUniverseState({
          activeWorldIndex: (activeWorldIndex - 1 + total) % total,
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection, activeWorldIndex, total]);

  const handleContainerKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (total === 0) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectWorld(safeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectWorld(safeIndex - 1);
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (!touchStartRef.current) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        selectWorld(safeIndex + 1);
      } else {
        selectWorld(safeIndex - 1);
      }
    }
  };

  if (!activeWorld) return null;

  const formattedTotal = String(total).padStart(2, "0");

  return (
    <section
      id="work"
      tabIndex={0}
      aria-label="Digital Worlds Explorer"
      onKeyDown={handleContainerKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative z-10 flex min-h-[100svh] flex-col justify-between bg-transparent px-6 py-24 text-[#e8eef5] outline-none md:px-12 md:py-28"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-10">
        {/* Top Explorer Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#cbd5e1]/12 pb-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <span className="font-mono-label text-[11px] tracking-[0.24em] text-[#2d8b8f] uppercase">
              Digital Worlds Explorer — Concept Studies
            </span>
            <RevealText
              text="SELECTED WORLDS"
              className="font-display text-3xl font-extrabold tracking-tight text-[#e8eef5] md:text-5xl"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="font-mono-label text-xs tracking-[0.22em] text-[#cbd5e1]">
              <span className="text-[#38bdf8]">{activeWorld.index}</span>
              <span className="mx-1.5 text-[#94a3b8]/50">/</span>
              <span className="text-[#94a3b8]">{formattedTotal}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectWorld(safeIndex - 1)}
                aria-label="Previous world"
                data-cursor="PREV"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cbd5e1]/20 bg-[#0e1318]/90 text-[#cbd5e1] transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => selectWorld(safeIndex + 1)}
                aria-label="Next world"
                data-cursor="NEXT"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cbd5e1]/20 bg-[#0e1318]/90 text-[#cbd5e1] transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Explorer Stage: Left typographic dossier + open right viewport for 3D PortfolioWorlds3D */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#cbd5e1]/15 bg-[#05070a]/75 p-6 md:p-9">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] transition-colors duration-500"
                style={{
                  background: `linear-gradient(90deg, ${activeWorld.worldConfig.primaryHex}, ${activeWorld.worldConfig.secondaryHex}, transparent)`,
                }}
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorld.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 border border-[#cbd5e1]/20 bg-[#0e1318] px-3 py-1 font-mono-label text-[11px] tracking-[0.18em] text-[#cbd5e1] uppercase">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: activeWorld.worldConfig.primaryHex,
                        }}
                        aria-hidden="true"
                      />
                      <span>{activeWorld.industry}</span>
                    </span>

                    <span className="font-mono-label text-[11px] tracking-[0.2em] text-[#94a3b8] uppercase">
                      {activeWorld.year}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-label text-xs tracking-[0.2em] text-[#38bdf8]">
                        {activeWorld.index}
                      </span>
                      <h3 className="font-display text-3xl font-extrabold tracking-tight text-[#e8eef5] md:text-5xl">
                        {activeWorld.name}
                      </h3>
                    </div>

                    <p className="max-w-xl text-sm leading-relaxed text-[#94a3b8] md:text-base">
                      {activeWorld.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeWorld.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#cbd5e1]/15 bg-[#0e1318] px-3 py-1 font-mono-label text-[11px] tracking-wider text-[#cbd5e1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#cbd5e1]/12 pt-5">
                    <MagneticButton
                      href={`/work/${activeWorld.slug}`}
                      dataCursor="ENTER"
                      className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/65 bg-[#0e1318] px-6 py-3 font-mono-label text-xs font-medium tracking-[0.18em] text-[#e8eef5] uppercase transition-colors hover:border-[#38bdf8] hover:bg-[#161d24] hover:text-[#38bdf8]"
                    >
                      <span>Enter World</span>
                      <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" />
                    </MagneticButton>

                    <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#94a3b8] uppercase">
                      ← → Keys or Swipe
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Open spatial stage window so the 3D PortfolioWorlds3D sculpture remains unobstructed */}
          <div className="hidden lg:col-span-6 lg:flex lg:min-h-[340px] lg:flex-col lg:items-end lg:justify-end">
            <div className="pointer-events-none border-r border-b border-[#cbd5e1]/15 pr-4 pb-3 text-right">
              <p className="font-mono-label text-[10px] tracking-[0.24em] text-[#94a3b8] uppercase">
                Active 3D Artifact
              </p>
              <p className="font-mono-label mt-1 text-xs tracking-[0.18em] text-[#38bdf8] uppercase">
                {activeWorld.worldConfig.geometry}
              </p>
            </div>
          </div>
        </div>

        {/* Orbital Selector Rail for all 5 Worlds */}
        <nav
          aria-label="Portfolio worlds selector"
          className="grid grid-cols-2 gap-2 border-t border-[#cbd5e1]/12 pt-5 sm:grid-cols-3 md:grid-cols-5 md:gap-3"
        >
          {PORTFOLIO_WORLDS.map((world, idx) => {
            const isSelected = idx === safeIndex;

            return (
              <button
                key={world.slug}
                type="button"
                onClick={() => selectWorld(idx)}
                aria-pressed={isSelected}
                data-cursor="WORLD"
                className={`group relative flex min-w-0 flex-col items-start gap-1.5 border px-3.5 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                  isSelected
                    ? "border-[#38bdf8]/65 bg-[#0e1318]/90 text-[#e8eef5]"
                    : "border-[#cbd5e1]/12 bg-[#05070a]/60 text-[#94a3b8] hover:border-[#2d8b8f]/60 hover:text-[#cbd5e1]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono-label text-[10px] tracking-[0.2em] ${
                      isSelected ? "text-[#38bdf8]" : "text-[#94a3b8]"
                    }`}
                  >
                    {world.index}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-transform ${
                      isSelected ? "scale-125" : "opacity-40 group-hover:opacity-80"
                    }`}
                    style={{ backgroundColor: world.worldConfig.primaryHex }}
                    aria-hidden="true"
                  />
                </div>
                <span className="font-display w-full truncate text-sm font-bold tracking-tight">
                  {world.name}
                </span>
                {isSelected && (
                  <motion.span
                    layoutId="orbis-world-rail-bar"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#2d8b8f] to-[#38bdf8]"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
