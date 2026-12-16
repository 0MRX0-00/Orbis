"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { contactConfig } from "@/data/site";
import {
  BUDGET_OPTIONS,
  resolveServiceParam,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  validateContactInput,
} from "@/lib/contact";
import { Button } from "@/components/ui/Button";

type FormStatus = "idle" | "submitting" | "sent" | "unconfigured" | "error";

interface FormValues {
  fullName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  details: string;
  website: string; // honeypot
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  details: "",
  website: "",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_VALUES,
    service: resolveServiceParam(serviceParam),
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    const resolved = resolveServiceParam(serviceParam);
    if (resolved) {
      setValues((prev) => (prev.service ? prev : { ...prev, service: resolved }));
    }
  }, [serviceParam]);

  function updateField(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function buildMailtoHref(): string {
    const subject = `[ORBiS Enquiry] ${values.service || "Project"} — ${values.fullName || "New Inquiry"}`;
    const body = [
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Company: ${values.company || "—"}`,
      `Service: ${values.service}`,
      `Budget: ${values.budget}`,
      `Timeline: ${values.timeline}`,
      "",
      "Project Details:",
      values.details,
    ].join("\n");

    return `mailto:${contactConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const validation = validateContactInput(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        status?: string;
        message?: string;
        errors?: Record<string, string>;
      };

      if (response.status === 503 || payload.status === "unconfigured") {
        setStatus("unconfigured");
        setServerMessage(
          payload.message ||
            "Direct enquiry delivery is not configured on this server yet.",
        );
        return;
      }

      if (response.status === 400 && payload.errors) {
        setErrors(payload.errors);
        setStatus("idle");
        return;
      }

      if (!response.ok) {
        setStatus("error");
        setServerMessage(
          payload.message ||
            "We could not submit your enquiry right now. Please try again.",
        );
        return;
      }

      setStatus("sent");
      setServerMessage(
        payload.message ||
          "Thank you. Your enquiry has been delivered and we will reply within one business day.",
      );
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while sending your enquiry. Please check your connection and try again.",
      );
    }
  }

  if (status === "sent") {
    return (
      <div
        className="rounded-2xl border border-[var(--accent-pine)]/30 bg-[var(--bg-elevated)] p-8 sm:p-10 space-y-5"
        role="status"
      >
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-pine)]/10 text-[var(--accent-pine)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="font-sans text-2xl font-medium text-[var(--ink-primary)]">
          Enquiry received
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
          {serverMessage}
        </p>
        <div className="pt-2">
          <Button
            variant="secondary"
            onClick={() => {
              setValues({
                ...INITIAL_VALUES,
                service: resolveServiceParam(serviceParam),
              });
              setStatus("idle");
              setServerMessage("");
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  const inputBaseClass =
    "w-full rounded-xl border bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 transition-colors focus:border-[var(--ink-primary)] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {/* Honeypot field — visually hidden, ignored by assistive tech */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {/* Honest 503 unconfigured notice with mailto fallback */}
      {status === "unconfigured" && (
        <div
          className="rounded-xl border border-[var(--accent-vermilion)]/40 bg-[var(--accent-vermilion)]/5 p-5 space-y-3"
          role="alert"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="h-5 w-5 text-[var(--accent-vermilion-text)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <p className="font-sans text-sm font-medium text-[var(--ink-primary)]">
                Direct form delivery is not configured on this server yet
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-muted)]">
                {serverMessage} Your details were not sent automatically. Use
                the pre-filled email link below to send your enquiry directly to{" "}
                <span className="font-mono text-[var(--ink-primary)]">
                  {contactConfig.email}
                </span>
                .
              </p>
            </div>
          </div>
          <div>
            <a
              href={buildMailtoHref()}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-xs font-medium text-[var(--bg-canvas)] hover:bg-[var(--accent-vermilion)] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open pre-filled email in your mail app</span>
            </a>
          </div>
        </div>
      )}

      {/* Generic / rate-limit / delivery error banner */}
      {status === "error" && (
        <div
          className="rounded-xl border border-[var(--accent-vermilion)]/40 bg-[var(--accent-vermilion)]/5 p-4 flex items-start gap-3"
          role="alert"
        >
          <AlertCircle
            className="h-5 w-5 text-[var(--accent-vermilion-text)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm text-[var(--ink-primary)]">{serverMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-fullName"
            className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)]"
          >
            Full Name <span className="text-[var(--accent-vermilion-text)]">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Alex Rivera"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "error-fullName" : undefined}
            className={`${inputBaseClass} ${
              errors.fullName
                ? "border-[var(--accent-vermilion)]"
                : "border-[var(--border-light)]"
            }`}
          />
          {errors.fullName && (
            <p
              id="error-fullName"
              className="text-xs text-[var(--accent-vermilion-text)]"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)]"
          >
            Work Email <span className="text-[var(--accent-vermilion-text)]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="alex@company.com"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            className={`${inputBaseClass} ${
              errors.email
                ? "border-[var(--accent-vermilion)]"
                : "border-[var(--border-light)]"
            }`}
          />
          {errors.email && (
            <p
              id="error-email"
              className="text-xs text-[var(--accent-vermilion-text)]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-company"
            className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)]"
          >
            Company / Organization
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            value={values.company}
            onChange={(e) => updateField("company", e.target.value)}
            className={`${inputBaseClass} border-[var(--border-light)]`}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-service"
            className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)]"
          >
            Service Needed <span className="text-[var(--accent-vermilion-text)]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={values.service}
            onChange={(e) => updateField("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "error-service" : undefined}
            className={`${inputBaseClass} ${
              errors.service
                ? "border-[var(--accent-vermilion)]"
                : "border-[var(--border-light)]"
            }`}
          >
            <option value="">Select a service…</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p
              id="error-service"
              className="text-xs text-[var(--accent-vermilion-text)]"
            >
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-budget"
            className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)]"
          >
            Estimated Budget <span className="text-[var(--accent-vermilion-text)]">*</span>
          </label>
          <select
            id="contact-budget"
            name="budget"
            required
            value={values.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? "error-budget" : undefined}
            className={`${inputBaseClass} ${
              errors.budget
                ? "border-[var(--accent-vermilion)]"
                : "border-[var(--border-light)]"
            }`}
          >
            <option value="">Select budget range…</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p
              id="error-budget"
              className="text-xs text-[var(--accent-vermilion-text)]"
            >
              {errors.budget}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-timeline"
            className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)]"
          >
            Target Timeline <span className="text-[var(--accent-vermilion-text)]">*</span>
          </label>
          <select
            id="contact-timeline"
            name="timeline"
            required
            value={values.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={errors.timeline ? "error-timeline" : undefined}
            className={`${inputBaseClass} ${
              errors.timeline
                ? "border-[var(--accent-vermilion)]"
                : "border-[var(--border-light)]"
            }`}
          >
            <option value="">Select timeline…</option>
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p
              id="error-timeline"
              className="text-xs text-[var(--accent-vermilion-text)]"
            >
              {errors.timeline}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-details"
          className="block font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink-primary)]"
        >
          Project Details <span className="text-[var(--accent-vermilion-text)]">*</span>
        </label>
        <textarea
          id="contact-details"
          name="details"
          rows={5}
          required
          placeholder="Tell us about your website goals, the tools or workflows you want connected, and anything else helpful to know."
          value={values.details}
          onChange={(e) => updateField("details", e.target.value)}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? "error-details" : undefined}
          className={`${inputBaseClass} resize-y ${
            errors.details
              ? "border-[var(--accent-vermilion)]"
              : "border-[var(--border-light)]"
          }`}
        />
        {errors.details && (
          <p
            id="error-details"
            className="text-xs text-[var(--accent-vermilion-text)]"
          >
            {errors.details}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-xs text-[var(--ink-muted)]">
          We reply to every enquiry within one business day.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{status === "submitting" ? "Sending…" : "Send Enquiry"}</span>
        </Button>
      </div>
    </form>
  );
}
