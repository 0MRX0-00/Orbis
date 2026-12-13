"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  openContactPortal,
  setUniverseState,
  updateUniverseRealtime,
  type SectionId,
} from "@/lib/universeStore";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ContactPortal } from "@/components/sections/ContactPortal";

const UniverseCanvas = dynamic(
  () => import("@/components/three/UniverseCanvas"),
  { ssr: false }
);

const SECTION_IDS: SectionId[] = ["hero", "work", "services", "about", "contact"];

export default function HomePage() {
  const mainRef = useRef<HTMLElement>(null);
  const syncedSearchRef = useRef(false);

  useEffect(() => {
    if (syncedSearchRef.current) return;
    syncedSearchRef.current = true;

    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get("type")?.trim();
    const contactParam = params.get("contact");

    if (typeParam) {
      setUniverseState({ contactProjectType: typeParam });
    }
    if (contactParam === "1") {
      openContactPortal(typeParam || undefined);
    }
  }, []);

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: mainEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          updateUniverseRealtime({ scrollProgress: self.progress });
        },
      });

      for (const id of SECTION_IDS) {
        const sectionEl = document.getElementById(id);
        if (!sectionEl) continue;

        ScrollTrigger.create({
          trigger: sectionEl,
          start: "top 50%",
          end: "bottom 50%",
          onEnter: () => setUniverseState({ activeSection: id }),
          onEnterBack: () => setUniverseState({ activeSection: id }),
          onUpdate: (self) => {
            if (self.isActive) {
              updateUniverseRealtime({ sectionProgress: self.progress });
            }
          },
        });
      }
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#05070a] text-[#e8eef5]">
      <UniverseCanvas />
      <Navbar />
      <main ref={mainRef} className="relative z-10">
        <HeroSection />
        <PortfolioSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <ContactPortal />
    </div>
  );
}
