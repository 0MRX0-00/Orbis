"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_BRAND } from "@/config/site";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const emptySubscribe = () => () => {};
const PRELOADER_STORAGE_KEY = "orbis_preloader_seen";

function readPreloaderSeen(): boolean {
  try {
    return sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function Preloader() {
  const reducedMotion = usePrefersReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const alreadySeen = useSyncExternalStore(
    emptySubscribe,
    readPreloaderSeen,
    () => true
  );
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);
  const visible = isClient && !reducedMotion && !alreadySeen && !dismissed;

  useEffect(() => {
    if (!visible) return;

    let rafId = 0;
    let dismissTimer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();
    const duration = 650;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        try {
          sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
        } catch {
          // Ignore restricted storage contexts
        }
        dismissTimer = setTimeout(() => setDismissed(true), 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (dismissTimer !== undefined) {
        clearTimeout(dismissTimer);
      }
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="orbis-preloader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#05070a] px-6 py-8 text-[#e8eef5] md:px-12 md:py-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-label text-xs tracking-[0.25em] text-[#94a3b8]">
              {SITE_BRAND.wordmark} — STUDIO
            </span>
            <span className="font-mono-label text-xs tracking-[0.2em] text-[#38bdf8]">
              INITIALIZING FIELD
            </span>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative flex items-center gap-5">
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative flex h-16 w-16 items-center justify-center"
              >
                <motion.span
                  animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.15, 0.45] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-[#2d8b8f]/60"
                />
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-1.5 rounded-full border border-[#cbd5e1]/45 border-t-[#38bdf8]"
                />
                <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.75)]" />
              </motion.div>
              <span className="font-display text-4xl font-bold tracking-tight text-[#e8eef5] md:text-6xl">
                {SITE_BRAND.wordmark}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="h-[2px] w-full overflow-hidden bg-[#161d24]">
              <div
                className="h-full bg-gradient-to-r from-[#1b5e63] via-[#2d8b8f] to-[#38bdf8] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-end justify-between">
              <span className="font-mono-label text-xs text-[#94a3b8]">
                {SITE_BRAND.tagline}
              </span>
              <span className="font-display text-3xl font-semibold tabular-nums tracking-tight text-[#e8eef5] md:text-5xl">
                {String(progress).padStart(3, "0")}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
