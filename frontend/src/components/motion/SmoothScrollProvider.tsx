"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { subscribeUniverse, universeState } from "@/lib/universeStore";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let lastContactOpen = universeState.contactOpen;
    if (lastContactOpen) {
      lenis.stop();
    }

    const unsubscribe = subscribeUniverse(() => {
      if (universeState.contactOpen !== lastContactOpen) {
        lastContactOpen = universeState.contactOpen;
        if (lastContactOpen) {
          lenis.stop();
        } else {
          lenis.start();
        }
      }
    });

    return () => {
      unsubscribe();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
