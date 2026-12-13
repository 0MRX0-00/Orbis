"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_BRAND } from "@/config/site";
import { openContactPortal, useUniverseSelector } from "@/lib/universeStore";
import { MagneticButton } from "@/components/motion/MagneticButton";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolledSnapshot() {
  return window.scrollY > 36;
}

function getScrolledServerSnapshot() {
  return false;
}

export function OrbisBrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="14"
        stroke="#cbd5e1"
        strokeWidth="1.5"
        strokeOpacity="0.9"
      />
      <ellipse
        cx="18"
        cy="18"
        rx="14"
        ry="5.5"
        transform="rotate(-24 18 18)"
        stroke="#2d8b8f"
        strokeWidth="1.65"
      />
      <circle cx="18" cy="18" r="2.75" fill="#38bdf8" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledSnapshot,
    getScrolledServerSnapshot
  );
  const activeSection = useUniverseSelector((s) => s.activeSection);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isWorkDetail = pathname?.startsWith("/work") ?? false;
  const currentChapter = isWorkDetail ? "work" : activeSection;
  const navItems = NAV_LINKS.filter((item) => item.id !== "contact");

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleContactAction = () => {
    setMobileOpen(false);
    if (pathname === "/") {
      openContactPortal();
      return;
    }
    router.push("/?contact=1");
  };

  return (
    <>
      <header className="pointer-events-none fixed left-0 top-0 z-50 w-full px-4 pt-4 md:px-10 md:pt-5">
        <div
          className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 transition-colors duration-300 md:px-6 ${
            scrolled
              ? "rounded-full border border-[#cbd5e1]/15 bg-[#05070a]/95 shadow-2xl shadow-black/60"
              : "rounded-full border border-transparent bg-transparent"
          }`}
        >
          <Link
            href="/#hero"
            className="group flex items-center gap-2.5 text-[#e8eef5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            aria-label={`${SITE_BRAND.name} Home`}
          >
            <OrbisBrandMark className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-display text-base font-bold tracking-[0.18em] text-[#e8eef5] md:text-lg">
              {SITE_BRAND.wordmark}
            </span>
          </Link>

          <div className="flex items-center gap-5 md:gap-7">
            <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
              {navItems.map((item) => {
                const isActive = currentChapter === item.id;
                const isSecondary = item.id !== "work";

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`relative py-1.5 font-mono-label text-[11px] tracking-[0.2em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                      isActive
                        ? "text-[#e8eef5]"
                        : isSecondary
                          ? scrolled
                            ? "text-[#94a3b8] hover:text-[#e8eef5]"
                            : "text-[#94a3b8]/75 hover:text-[#e8eef5]"
                          : "text-[#cbd5e1] hover:text-[#38bdf8]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="orbis-nav-indicator"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#2d8b8f] to-[#38bdf8]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:block">
              <MagneticButton
                onClick={handleContactAction}
                dataCursor="PORTAL"
                ariaLabel="Open Contact Portal"
                className="inline-flex items-center gap-2 rounded-full border border-[#2d8b8f]/65 bg-[#0e1318] px-5 py-2 font-mono-label text-[11px] font-medium tracking-[0.2em] text-[#e8eef5] uppercase transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                <span>CONTACT</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#38bdf8]" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cbd5e1]/20 bg-[#0e1318] text-[#e8eef5] transition-colors hover:border-[#38bdf8] md:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#05070a] px-6 pb-10 pt-28 text-[#e8eef5] md:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navItems.map((item, idx) => {
                const isActive = currentChapter === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-baseline justify-between border-b border-[#cbd5e1]/12 py-5 font-display text-3xl font-bold tracking-tight transition-colors ${
                        isActive ? "text-[#38bdf8]" : "text-[#e8eef5]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-label text-xs text-[#2d8b8f]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={handleContactAction}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#2d8b8f]/70 bg-[#0e1318] px-6 py-4 font-mono-label text-xs font-medium tracking-[0.2em] text-[#e8eef5] uppercase transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
              >
                <span>CONTACT</span>
                <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" />
              </button>
              <p className="text-center font-mono-label text-xs text-[#94a3b8]">
                {SITE_BRAND.email} • {SITE_BRAND.domain}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
