"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const subscribeFinePointer = (callback: () => void) => {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

export function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const cursorRef = useRef<HTMLDivElement>(null);
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );
  const enabled = !reducedMotion && finePointer;
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let hasMoved = false;
    let lastActive = false;
    let lastLabel: string | null = null;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        curX = mouseX;
        curY = mouseY;
        if (cursorRef.current) {
          cursorRef.current.style.opacity = "1";
        }
      }

      const target = (e.target as HTMLElement | null)?.closest(
        "a, button, [data-cursor]"
      ) as HTMLElement | null;

      const nextActive = Boolean(target);
      const nextLabel = target ? target.getAttribute("data-cursor") : null;

      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActive(nextActive);
      }
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onLeave = () => {
      hasMoved = false;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0";
      }
    };

    const render = () => {
      curX += (mouseX - curX) * 0.2;
      curY += (mouseY - curY) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate3d(-50%, -50%, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      style={{ opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[90] transition-opacity duration-200"
      aria-hidden="true"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
          label
            ? "h-16 w-16 border-[#38bdf8]/80 bg-[#0e1318] font-mono-label text-[10px] font-medium tracking-[0.18em] text-[#e8eef5] shadow-[0_0_20px_rgba(56,189,248,0.22)]"
            : active
              ? "h-9 w-9 border-[#2d8b8f] bg-[#161d24]/70"
              : "h-4 w-4 border-[#cbd5e1]/65 bg-transparent"
        }`}
      >
        {label ? (
          <span>{label}</span>
        ) : (
          <span
            className={`rounded-full transition-all duration-200 ${
              active ? "h-1.5 w-1.5 bg-[#38bdf8]" : "h-1 w-1 bg-[#cbd5e1]"
            }`}
          />
        )}
      </div>
    </div>
  );
}
