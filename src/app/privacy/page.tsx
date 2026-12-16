import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { contactConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ORBiS handles project inquiry data submitted through our website contact form.",
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="bg-[var(--bg-canvas)] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 border-b border-[var(--border-light)] pb-8">
          <Badge variant="default">Legal · Plain Language</Badge>
          <h1 className="font-sans text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink-primary)]">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--ink-muted)]">
            Applies to orbis.studio and our /api/contact inquiry endpoint
          </p>
        </div>

        <div className="mt-10 space-y-10 text-base leading-relaxed text-[var(--ink-muted)]">
          <section className="space-y-3">
            <h2 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
              1. What information we collect
            </h2>
            <p>
              We only collect the information you voluntarily submit through our{" "}
              <Link
                href="/contact"
                className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-[var(--accent-vermilion-text)]"
              >
                contact form
              </Link>{" "}
              (handled by our <code className="font-mono text-sm">/api/contact</code> endpoint) or
              send directly to our studio email address. This typically includes your name, email
              address, company name, selected service interest, and project message.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
              2. How we use your inquiry data
            </h2>
            <p>
              Information submitted via our contact form is used solely to review your project
              request, reply to your inquiry, and prepare a relevant scope or follow-up
              conversation. We do not sell, rent, or trade your contact details to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
              3. Cookies &amp; tracking
            </h2>
            <p>
              This website does not run third-party advertising trackers or behavioral profiling
              scripts. Essential server logs may record standard request metadata (such as
              timestamps and error codes) strictly for security, spam prevention, and reliability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
              4. Data retention &amp; your rights
            </h2>
            <p>
              We retain project inquiry messages only as long as needed to communicate with you
              about a potential or active engagement. You may request access to, correction of, or
              deletion of your inquiry details at any time.
            </p>
          </section>

          <section className="space-y-3 border-t border-[var(--border-light)] pt-8">
            <h2 className="font-sans text-xl font-medium text-[var(--ink-primary)]">
              5. Contact
            </h2>
            <p>
              For any privacy or data-removal request, email{" "}
              <a
                href={`mailto:${contactConfig.email}`}
                className="font-mono text-sm text-[var(--ink-primary)] underline underline-offset-4 hover:text-[var(--accent-vermilion-text)]"
              >
                {contactConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
