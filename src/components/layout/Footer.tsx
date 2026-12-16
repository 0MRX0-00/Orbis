import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OrbisMark } from "@/components/brand/OrbisMark";
import { brand, contactConfig, navItems } from "@/data/site";

const CORE_SERVICES = [
  { label: "Business Websites", href: "/services#web-design" },
  { label: "Workflow Automation", href: "/services#automation" },
  { label: "CRM & Lead Routing", href: "/services#automation" },
  { label: "Booking & Onboarding", href: "/services#automation" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-dark)] bg-[#111110] text-[#F4F1EA]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="space-y-5 lg:col-span-5">
            <Link
              href="/"
              aria-label="ORBiS home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-4"
            >
              <OrbisMark variant="light" size="md" />
            </Link>

            <p className="max-w-sm text-base leading-relaxed text-[var(--ink-dark-muted)]">
              {brand.philosophy} {brand.shortDescription}
            </p>

            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D94826]">
              {brand.tagline}
            </p>
          </div>

          {/* Sitemap column */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-dark-muted)]">
              Sitemap
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#F4F1EA]/90 transition-colors hover:text-[#D94826]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services column */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-dark-muted)]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {CORE_SERVICES.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-sm text-[#F4F1EA]/90 transition-colors hover:text-[#D94826]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact block */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-dark-muted)]">
              Studio Contact
            </h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <p>
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="font-medium text-[#F4F1EA] transition-colors hover:text-[#D94826]"
                >
                  {contactConfig.email}
                </a>
              </p>
              {contactConfig.phone && (
                <p className="text-[var(--ink-dark-muted)]">{contactConfig.phone}</p>
              )}
              <p className="text-[var(--ink-dark-muted)]">{contactConfig.location}</p>
              <p className="font-mono text-xs text-[#D94826] pt-1">
                {contactConfig.availability}
              </p>
            </div>

            {contactConfig.socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                {contactConfig.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-dark-muted)] transition-colors hover:text-[#F4F1EA]"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom hairline bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-dark)] pt-8 text-xs text-[var(--ink-dark-muted)] sm:flex-row sm:items-center">
          <p>
            © {brand.copyrightYear} {brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#F4F1EA]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-[#F4F1EA]"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
