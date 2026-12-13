"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_CONTENT } from "@/config/site";
import { RevealText } from "@/components/motion/RevealText";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal-item", {
        y: reducedMotion ? 0 : 24,
        opacity: 0,
        duration: reducedMotion ? 0.3 : 0.75,
        stagger: reducedMotion ? 0 : 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Orbis"
      className="relative z-10 flex min-h-[90svh] items-center bg-transparent px-6 py-24 text-[#e8eef5] md:px-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl space-y-14">
        <div className="max-w-4xl space-y-6">
          <span className="font-mono-label block text-[11px] tracking-[0.24em] text-[#2d8b8f] uppercase">
            {ABOUT_CONTENT.eyebrow}
          </span>

          <RevealText
            text={ABOUT_CONTENT.statement}
            className="font-display text-4xl leading-[0.96] font-extrabold tracking-tight text-[#e8eef5] sm:text-5xl md:text-7xl"
          />

          <p className="about-reveal-item max-w-2xl text-lg leading-relaxed font-normal text-[#cbd5e1] md:text-2xl">
            {ABOUT_CONTENT.supporting}
          </p>
        </div>

        <div className="grid gap-10 border-t border-[#cbd5e1]/12 pt-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            {ABOUT_CONTENT.manifesto.map((paragraph, idx) => (
              <p
                key={idx}
                className="about-reveal-item max-w-xl text-sm leading-relaxed text-[#94a3b8] md:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-6">
            {ABOUT_CONTENT.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="about-reveal-item border-t border-[#2d8b8f]/50 bg-[#05070a]/55 px-4 pt-5 pb-4"
              >
                <p className="font-mono-label text-[10px] tracking-[0.22em] text-[#38bdf8] uppercase">
                  {pillar.label}
                </p>
                <p className="font-display mt-3 text-xl font-bold tracking-tight text-[#e8eef5] md:text-2xl">
                  {pillar.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
