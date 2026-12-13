"use client";

import { ArrowUpRight } from "lucide-react";
import { SITE_BRAND } from "@/config/site";
import { openContactPortal } from "@/lib/universeStore";
import { RevealText } from "@/components/motion/RevealText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ContactFormCore } from "@/components/sections/ContactPortal";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 min-h-[90svh] border-t border-[#cbd5e1]/15 px-6 py-24 text-[#e8eef5] md:px-12 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-between space-y-10 lg:col-span-5">
          <div className="space-y-6">
            <span className="font-mono-label text-xs tracking-[0.24em] text-[#2d8b8f] uppercase">
              05 // Transmission
            </span>
            <RevealText
              text="LET'S BUILD YOUR NEXT WORLD."
              className="font-display text-4xl leading-[0.96] font-extrabold tracking-tight text-[#e8eef5] md:text-6xl"
            />
            <p className="max-w-md text-sm leading-relaxed text-[#94a3b8] md:text-base">
              Share your vision, timeline, and technical scope. Submit directly
              below or open the full-screen transmission portal to configure your
              commission.
            </p>

            <div className="pt-2">
              <MagneticButton
                type="button"
                onClick={() => openContactPortal()}
                dataCursor="PORTAL"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/50 bg-[#0e1318] px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#38bdf8] uppercase transition-colors hover:border-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#05070a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                <span>Open Contact Portal</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-[#cbd5e1]/20 bg-[#0e1318] p-6">
            <p className="font-mono-label text-[11px] tracking-[0.2em] text-[#2d8b8f] uppercase">
              Studio Coordinates [Editable]
            </p>
            <div className="space-y-2">
              <p className="font-display text-lg font-bold text-[#cbd5e1]">
                {SITE_BRAND.email}
              </p>
              <p className="font-mono-label text-xs text-[#94a3b8]">
                {SITE_BRAND.phonePlaceholder}
              </p>
              <p className="text-xs text-[#94a3b8]">
                {SITE_BRAND.locationPlaceholder}
              </p>
            </div>
            <p className="border-t border-[#cbd5e1]/15 pt-3 font-mono-label text-[11px] text-[#38bdf8]">
              {SITE_BRAND.availabilityNote}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[#cbd5e1]/20 bg-[#0e1318] p-6 sm:p-8 md:p-10">
            <div className="mb-6 flex items-center justify-between border-b border-[#cbd5e1]/15 pb-4">
              <span className="font-mono-label text-[11px] tracking-[0.2em] text-[#cbd5e1] uppercase">
                Direct Inquiry Dispatch
              </span>
              <span className="font-mono-label text-[11px] text-[#2d8b8f]">
                RUST AXUM :: PGSQL
              </span>
            </div>
            <ContactFormCore idPrefix="inline" />
          </div>
        </div>
      </div>
    </section>
  );
}
