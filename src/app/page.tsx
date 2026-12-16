import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { CapabilitiesSplitSection } from "@/components/home/CapabilitiesSplitSection";
import { WhyOrbisSection } from "@/components/home/WhyOrbisSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TechnologiesSection } from "@/components/home/TechnologiesSection";
import { StandardsOrTestimonialsSection } from "@/components/home/StandardsOrTestimonialsSection";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export const metadata: Metadata = {
  title: "ORBiS — Web Design & Business Automation Studio",
  description:
    "We make businesses look better. And work smarter. Custom Next.js websites and connected business automation systems.",
};

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <BrandIntroSection />
      <FeaturedProjectsSection />
      <CapabilitiesSplitSection />
      <WhyOrbisSection />
      <ProcessSection />
      <TechnologiesSection />
      <StandardsOrTestimonialsSection />
      <ClosingCtaSection />
    </main>
  );
}
