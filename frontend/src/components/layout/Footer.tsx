"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import {
  NAV_LINKS,
  SERVICES,
  SITE_BRAND,
  SOCIAL_LINKS,
} from "@/config/site";
import { openContactPortal } from "@/lib/universeStore";
import { OrbisBrandMark } from "./Navbar";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenPortal = () => {
    if (pathname === "/") {
      openContactPortal();
      return;
    }
    router.push("/?contact=1");
  };

  return (
    <footer
      id="footer"
      className="relative z-10 overflow-hidden border-t border-[#cbd5e1]/12 bg-[#05070a] px-6 pb-10 pt-20 text-[#e8eef5] md:px-12 md:pt-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2d8b8f]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-[#cbd5e1]/12 pb-16 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5">
            <div className="flex items-center gap-3">
              <OrbisBrandMark className="h-8 w-8" />
              <span className="font-display text-2xl font-bold tracking-[0.16em] text-[#e8eef5]">
                {SITE_BRAND.wordmark}
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#94a3b8]">
              {SITE_BRAND.tagline}. Centralized editable brand copy, concept
              worlds, and studio metadata live in{" "}
              <code className="font-mono-label text-xs text-[#38bdf8]">
                src/config/site.ts
              </code>
              .
            </p>

            <div className="space-y-1.5 font-mono-label text-xs text-[#94a3b8]">
              <p className="text-[#cbd5e1]">{SITE_BRAND.availabilityNote}</p>
              <p>{SITE_BRAND.locationPlaceholder}</p>
            </div>

            <div className="pt-2">
              <MagneticButton
                onClick={handleOpenPortal}
                dataCursor="PORTAL"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#2d8b8f]/65 bg-[#0e1318] px-5 py-3 font-mono-label text-[11px] font-medium tracking-[0.18em] text-[#e8eef5] uppercase transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
              >
                <span>Open Contact Portal</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#38bdf8]" />
              </MagneticButton>
            </div>
          </div>

          <div className="space-y-4 md:col-span-2">
            <h3 className="font-mono-label text-[11px] tracking-[0.2em] text-[#94a3b8] uppercase">
              Chapters
            </h3>
            <ul className="space-y-2.5 text-sm text-[#cbd5e1]">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#38bdf8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h3 className="font-mono-label text-[11px] tracking-[0.2em] text-[#94a3b8] uppercase">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm text-[#cbd5e1]">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href="/#services"
                    className="transition-colors hover:text-[#38bdf8]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-2">
            <h3 className="font-mono-label text-[11px] tracking-[0.2em] text-[#94a3b8] uppercase">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-[#cbd5e1]">
              <li>
                <a
                  href={`mailto:${SITE_BRAND.email}`}
                  className="text-[#38bdf8] transition-colors hover:text-[#e8eef5]"
                >
                  {SITE_BRAND.email}
                </a>
              </li>
              <li className="text-xs text-[#94a3b8]">
                {SITE_BRAND.phonePlaceholder}
              </li>
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="text-[#94a3b8] transition-colors hover:text-[#e8eef5]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 pt-8 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold tracking-tight text-[#cbd5e1]/10 select-none sm:text-4xl md:text-5xl">
              {SITE_BRAND.wordmark} STUDIO
            </p>
            <p className="font-mono-label text-xs text-[#94a3b8]">
              © {SITE_BRAND.copyrightYear} {SITE_BRAND.name}. Concept &amp;
              editable studio showcase.
            </p>
          </div>

          <MagneticButton
            onClick={scrollToTop}
            ariaLabel="Back to top"
            dataCursor="TOP"
            className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1]/20 bg-[#0e1318] px-5 py-3 font-mono-label text-[11px] font-medium tracking-[0.2em] text-[#cbd5e1] uppercase transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
