import React from "react";
import { ArrowRight } from "lucide-react";
import { OrbisMark } from "@/components/brand/OrbisMark";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[75vh] items-center bg-[var(--bg-canvas)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <OrbisMark variant="dark" size="md" />

        <div className="space-y-4">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-vermilion-text)]">
            [404] · Route Not Found
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[var(--ink-primary)]">
            This page is outside our{" "}
            <span className="font-serif italic font-normal text-[var(--accent-vermilion-text)]">
              orbit
            </span>
            .
          </h1>
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--ink-muted)]">
            The link may be outdated or the page may have moved. Use one of the direct routes
            below to get back on track.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button href="/" variant="primary" size="md">
            <span>Back to Home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href="/services" variant="secondary" size="md">
            Services
          </Button>
          <Button href="/work" variant="secondary" size="md">
            Work
          </Button>
          <Button href="/contact" variant="secondary" size="md">
            Contact
          </Button>
        </div>
      </div>
    </main>
  );
}
