"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, Send, X } from "lucide-react";
import { CONTACT_OPTIONS, SITE_BRAND } from "@/config/site";
import {
  closeContactPortal,
  setUniverseState,
  useUniverseSelector,
} from "@/lib/universeStore";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

interface ContactFormState {
  name: string;
  email: string;
  businessName: string;
  budget: string;
  description: string;
  website: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  businessName?: string;
  projectType?: string;
  budget?: string;
  description?: string;
}

export interface ContactFormCoreProps {
  projectType?: string;
  onProjectTypeChange?: (value: string) => void;
  idPrefix?: string;
  onSuccess?: () => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INPUT_CLASS =
  "w-full rounded-lg border border-[#cbd5e1]/20 bg-[#05070a] px-4 py-3 text-sm text-[#e8eef5] placeholder:text-[#94a3b8]/50 outline-none transition-colors focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8]/40";

const LABEL_CLASS =
  "block font-mono-label text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase";

function mapServerFields(fields: Record<string, unknown> | undefined): FieldErrors {
  if (!fields) return {};
  const mapped: FieldErrors = {};
  if (typeof fields.name === "string") mapped.name = fields.name;
  if (typeof fields.email === "string") mapped.email = fields.email;
  if (typeof fields.business_name === "string") mapped.businessName = fields.business_name;
  if (typeof fields.project_type === "string") mapped.projectType = fields.project_type;
  if (typeof fields.budget === "string") mapped.budget = fields.budget;
  if (typeof fields.description === "string") mapped.description = fields.description;
  return mapped;
}

export function ContactFormCore({
  projectType,
  onProjectTypeChange,
  idPrefix = "portal",
  onSuccess,
}: ContactFormCoreProps) {
  const storeProjectType = useUniverseSelector((s) => s.contactProjectType);
  const activeProjectType =
    projectType || storeProjectType || CONTACT_OPTIONS.projectTypes[0];

  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    businessName: "",
    budget: CONTACT_OPTIONS.budgets[1],
    description: "",
    website: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState<string>("");

  const handleProjectTypeChange = (nextValue: string) => {
    if (onProjectTypeChange) {
      onProjectTypeChange(nextValue);
    } else {
      setUniverseState({ contactProjectType: nextValue });
    }
    if (errors.projectType) {
      setErrors((prev) => ({ ...prev, projectType: undefined }));
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedBusiness = form.businessName.trim();
    const trimmedDesc = form.description.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      next.name = "Name must be between 2 and 120 characters.";
    }
    if (!EMAIL_RE.test(trimmedEmail) || trimmedEmail.length > 255) {
      next.email = "Please enter a valid email address.";
    }
    if (trimmedBusiness.length > 160) {
      next.businessName = "Business name must be 160 characters or fewer.";
    }
    if (trimmedDesc.length < 15 || trimmedDesc.length > 4000) {
      next.description =
        "Please share a brief project overview (at least 15 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("submitting");
    setServerMessage("");

    const apiBase =
      process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:8080";

    try {
      const response = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          business_name: form.businessName.trim() || null,
          project_type: activeProjectType,
          budget: form.budget,
          description: form.description.trim(),
          website: form.website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        fields?: Record<string, unknown>;
      };

      if (!response.ok) {
        setStatus("error");
        const serverFields = mapServerFields(payload?.fields);
        if (Object.keys(serverFields).length > 0) {
          setErrors(serverFields);
        }
        setServerMessage(
          payload?.error ||
            `Submission rejected (HTTP ${response.status}). Please verify your details.`
        );
        return;
      }

      setStatus("success");
      setErrors({});
      setServerMessage(
        payload?.message ||
          "Inquiry received and saved. We will respond within one business day."
      );
      setForm((prev) => ({
        ...prev,
        name: "",
        email: "",
        businessName: "",
        description: "",
        website: "",
      }));
      onSuccess?.();
    } catch {
      setStatus("error");
      setServerMessage(
        `Unable to reach the Orbis backend API (${apiBase}/api/contact). Ensure the Rust Axum server is running on port 8080 or email ${SITE_BRAND.email} directly.`
      );
    }
  };

  const projectTypeOptions = CONTACT_OPTIONS.projectTypes.includes(
    activeProjectType as (typeof CONTACT_OPTIONS.projectTypes)[number]
  )
    ? CONTACT_OPTIONS.projectTypes
    : [activeProjectType, ...CONTACT_OPTIONS.projectTypes];

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Hidden honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-name`} className={LABEL_CLASS}>
            Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            aria-invalid={Boolean(errors.name)}
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="Alex Rivera"
            className={INPUT_CLASS}
          />
          {errors.name && (
            <p className="text-xs text-rose-400" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-email`} className={LABEL_CLASS}>
            Email *
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="you@company.com"
            className={INPUT_CLASS}
          />
          {errors.email && (
            <p className="text-xs text-rose-400" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-business`} className={LABEL_CLASS}>
            Business Name
          </label>
          <input
            id={`${idPrefix}-business`}
            name="businessName"
            type="text"
            aria-invalid={Boolean(errors.businessName)}
            value={form.businessName}
            onChange={(e) => {
              setForm({ ...form, businessName: e.target.value });
              if (errors.businessName) {
                setErrors({ ...errors, businessName: undefined });
              }
            }}
            placeholder="Company / Studio"
            className={INPUT_CLASS}
          />
          {errors.businessName && (
            <p className="text-xs text-rose-400" role="alert">
              {errors.businessName}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-type`} className={LABEL_CLASS}>
            Project Type
          </label>
          <select
            id={`${idPrefix}-type`}
            name="projectType"
            aria-invalid={Boolean(errors.projectType)}
            value={activeProjectType}
            onChange={(e) => handleProjectTypeChange(e.target.value)}
            className={INPUT_CLASS}
          >
            {projectTypeOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-[#0e1318] text-[#e8eef5]">
                {opt}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="text-xs text-rose-400" role="alert">
              {errors.projectType}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-budget`} className={LABEL_CLASS}>
            Budget
          </label>
          <select
            id={`${idPrefix}-budget`}
            name="budget"
            aria-invalid={Boolean(errors.budget)}
            value={form.budget}
            onChange={(e) => {
              setForm({ ...form, budget: e.target.value });
              if (errors.budget) setErrors({ ...errors, budget: undefined });
            }}
            className={INPUT_CLASS}
          >
            {CONTACT_OPTIONS.budgets.map((opt) => (
              <option key={opt} value={opt} className="bg-[#0e1318] text-[#e8eef5]">
                {opt}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p className="text-xs text-rose-400" role="alert">
              {errors.budget}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${idPrefix}-description`} className={LABEL_CLASS}>
          Project Description *
        </label>
        <textarea
          id={`${idPrefix}-description`}
          name="description"
          rows={4}
          required
          aria-invalid={Boolean(errors.description)}
          value={form.description}
          onChange={(e) => {
            setForm({ ...form, description: e.target.value });
            if (errors.description) {
              setErrors({ ...errors, description: undefined });
            }
          }}
          placeholder="Describe your digital world, objectives, scope, and target timeline..."
          className={INPUT_CLASS}
        />
        {errors.description && (
          <p className="text-xs text-rose-400" role="alert">
            {errors.description}
          </p>
        )}
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-[#2d8b8f]/60 bg-[#1b5e63]/20 p-4 text-sm text-[#e8eef5]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
          <span>{serverMessage}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-rose-400/40 bg-rose-950/35 p-4 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <span className="font-mono-label text-[11px] text-[#94a3b8]">
          * Required fields · Encrypted REST transmission
        </span>

        <MagneticButton
          type="submit"
          disabled={status === "submitting"}
          dataCursor="SEND"
          className="inline-flex items-center gap-2.5 rounded-full border border-[#cbd5e1]/30 bg-[#cbd5e1] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#05070a] uppercase transition-colors hover:border-[#38bdf8] hover:bg-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Transmitting...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <Send className="h-3.5 w-3.5" />
            </>
          )}
        </MagneticButton>
      </div>
    </form>
  );
}

export function ContactPortal() {
  const isOpen = useUniverseSelector((s) => s.contactOpen);
  const reducedMotion = usePrefersReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeContactPortal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          <motion.div
            key="contact-portal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.22 }}
            onClick={closeContactPortal}
            className="fixed inset-0 bg-[#05070a]/92"
            aria-hidden="true"
          />

          <motion.div
            key="contact-portal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-portal-title"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(4% 4% 4% 4%)", scale: 0.985 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(4% 4% 4% 4%)", scale: 0.985 }
            }
            transition={{
              duration: reducedMotion ? 0.01 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 max-h-[90svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-xl border border-[#cbd5e1]/25 bg-[#0e1318] p-6 shadow-2xl sm:p-8 md:p-10"
          >
            {/* Corner architectural ticks */}
            <span
              className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t border-l border-[#38bdf8]"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r border-b border-[#2d8b8f]"
              aria-hidden="true"
            />

            <div className="mb-8 flex items-start justify-between gap-4 border-b border-[#cbd5e1]/15 pb-6">
              <div className="space-y-2">
                <p className="font-mono-label text-[11px] tracking-[0.22em] text-[#2d8b8f] uppercase">
                  {SITE_BRAND.wordmark} {"//"} Contact Portal
                </p>
                <h2
                  id="contact-portal-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#e8eef5] sm:text-3xl"
                >
                  INITIATE A DIGITAL WORLD
                </h2>
                <p className="text-xs text-[#94a3b8]">
                  Direct channel: {SITE_BRAND.email} · {SITE_BRAND.availabilityNote}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeContactPortal}
                aria-label="Close Contact Portal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#cbd5e1]/25 bg-[#161d24] text-[#cbd5e1] transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ContactFormCore idPrefix="portal" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
