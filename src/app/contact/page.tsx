import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { contactConfig } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a web design or business automation project with ORBiS Studio.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <header className="max-w-3xl space-y-5 mb-12 sm:mb-16">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
              [01]
            </span>{" "}
            Project Enquiry
          </span>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--ink-primary)]">
            Tell us what you&apos;re{" "}
            <span className="font-serif italic font-normal">building</span>.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-muted)]">
            Share your scope, timeline, and the manual handoffs you want to
            eliminate. Every enquiry goes straight to our studio team—no sales
            scripts or automated runaround.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Form column */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-8 font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  Loading enquiry form…
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Studio details sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-7 sm:p-8 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-sans text-xl font-medium text-[var(--ink-primary)]">
                  Reach ORBiS Studio
                </h2>
              </div>

              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail
                    className="h-4 w-4 text-[var(--accent-vermilion-text)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${contactConfig.email}`}
                        className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent-vermilion-text)] transition-colors"
                      >
                        {contactConfig.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-4 w-4 text-[var(--accent-vermilion-text)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      Phone
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`}
                        className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent-vermilion-text)] transition-colors"
                      >
                        {contactConfig.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-4 w-4 text-[var(--accent-vermilion-text)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-[var(--ink-primary)]">
                      {contactConfig.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="h-4 w-4 text-[var(--accent-pine)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      Availability
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--ink-primary)]">
                      {contactConfig.availability}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="pt-5 border-t border-[var(--border-light)] space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  Elsewhere
                </p>
                <ul className="space-y-2">
                  {contactConfig.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-lg border border-[var(--border-light)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm hover:border-[var(--ink-primary)] transition-colors"
                      >
                        <span className="font-medium text-[var(--ink-primary)]">
                          {social.label}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] group-hover:text-[var(--accent-vermilion-text)] transition-colors">
                          {social.handle}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
