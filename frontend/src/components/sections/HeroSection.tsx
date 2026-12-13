"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { HERO_CONTENT } from "@/config/site";
import { useUniverseSelector } from "@/lib/universeStore";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isTouchDevice = useUniverseSelector((s) => s.isTouchDevice);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-entry", {
        y: reducedMotion ? 0 : 22,
        opacity: reducedMotion ? 0 : 1,
        duration: reducedMotion ? 0.3 : 0.75,
        stagger: reducedMotion ? 0 : 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const interactionHint = isTouchDevice
    ? HERO_CONTENT.interactionHintTouch
    : HERO_CONTENT.interactionHintDesktop;

  const statementWords = HERO_CONTENT.statement.split(" ");
  const leadPhrase = statementWords.slice(0, 2).join(" ");
  const accentPhrase = statementWords.slice(2).join(" ");

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 flex min-h-[100svh] flex-col justify-between bg-transparent px-6 pb-8 pt-28 text-[#e8eef5] md:px-12 md:pb-12 md:pt-32"
    >
      <div aria-hidden="true" className="h-2 md:h-6" />

      <div className="mx-auto w-full max-w-7xl py-8">
        <div className="max-w-4xl space-y-6">
          <h1 className="hero-entry font-display text-[clamp(2.5rem,7.2vw,6.25rem)] leading-[0.94] font-extrabold tracking-[-0.03em] text-[#e8eef5]">
            <span className="block">{leadPhrase}</span>
            <span className="block bg-gradient-to-r from-[#e8eef5] via-[#cbd5e1] to-[#38bdf8] bg-clip-text text-transparent">
              {accentPhrase}
            </span>
          </h1>

          <p className="hero-entry max-w-xl text-base leading-relaxed font-normal tracking-wide text-[#94a3b8] md:text-xl">
            {HERO_CONTENT.supporting}
          </p>
        </div>
      </div>

      <div className="hero-entry mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 border-t border-[#cbd5e1]/12 pt-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3 font-mono-label text-[11px] tracking-[0.22em] text-[#94a3b8] uppercase">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] motion-safe:animate-pulse"
            aria-hidden="true"
          />
          <span>{interactionHint}</span>
        </div>

        <a
          href="#work"
          data-cursor="ENTER"
          className="group inline-flex items-center gap-3 font-mono-label text-[11px] tracking-[0.22em] text-[#cbd5e1] uppercase transition-colors hover:text-[#38bdf8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
        >
          <span>{HERO_CONTENT.scrollCue}</span>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#2d8b8f]/60 bg-[#0e1318]/80 transition-colors group-hover:border-[#38bdf8]">
            <ArrowDown className="h-3.5 w-3.5 text-[#38bdf8] motion-safe:animate-bounce" />
          </span>
        </a>
      </div>
    </section>
  );
}
