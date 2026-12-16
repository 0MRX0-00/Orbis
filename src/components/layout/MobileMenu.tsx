"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { OrbisMark } from "@/components/brand/OrbisMark";
import { Button } from "@/components/ui/Button";
import { contactConfig, navItems } from "@/data/site";

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({
  isOpen,
  onClose,
  returnFocusRef,
}: MobileMenuProps) {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Close drawer automatically on route change
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      if (isOpen) {
        onClose();
      }
    }
  }, [pathname, isOpen, onClose]);

  // Esc key dismissal, body scroll lock, and focus management
  useEffect(() => {
    if (!isOpen) {
      if (wasOpen.current) {
        wasOpen.current = false;
        returnFocusRef?.current?.focus();
      }
      return;
    }

    wasOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, returnFocusRef]);

  const isActiveRoute = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[#111110] text-[#F4F1EA] md:hidden"
        >
          {/* Header bar */}
          <div className="flex h-16 items-center justify-between border-b border-[var(--border-dark)] px-5 sm:px-8">
            <Link
              href="/"
              onClick={onClose}
              aria-label="ORBiS home"
              className="focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-4"
            >
              <OrbisMark variant="light" size="md" />
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-dark)] text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#1A1A18] focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-2"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Editorial navigation links */}
          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-8 sm:px-8"
          >
            <ul className="divide-y divide-[var(--border-dark)] border-b border-[var(--border-dark)]">
              {navItems.map((item, idx) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline justify-between py-4 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-2"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tracking-[0.12em] text-[var(--ink-dark-muted)]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-3xl font-medium tracking-[-0.02em] transition-colors ${
                            active
                              ? "text-[#D94826]"
                              : "text-[#F4F1EA] group-hover:text-[#D94826]"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          active
                            ? "text-[#D94826]"
                            : "text-[var(--ink-dark-muted)] group-hover:text-[#F4F1EA]"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Bottom CTA & studio contact */}
            <div className="mt-8 space-y-6">
              <Button
                href="/contact"
                onClick={onClose}
                size="lg"
                className="w-full !bg-[#F4F1EA] !text-[#111110] !border-[#F4F1EA] hover:!bg-[#D94826] hover:!border-[#D94826] hover:!text-white"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 font-mono text-xs text-[var(--ink-dark-muted)]">
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="hover:text-[#F4F1EA] transition-colors"
                >
                  {contactConfig.email}
                </a>
                <span>{contactConfig.availability}</span>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
