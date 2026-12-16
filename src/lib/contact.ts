export const SERVICE_OPTIONS = [
  "New Website",
  "Website Redesign",
  "Business Automation",
  "Website + Automation",
  "Other",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const BUDGET_OPTIONS = [
  "Under $3,000",
  "$3,000 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
  "Not sure yet",
] as const;

export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1–2 months",
  "Within 3–6 months",
  "Flexible / Exploring",
] as const;

export type TimelineOption = (typeof TIMELINE_OPTIONS)[number];

export interface ContactSubmission {
  fullName: string;
  email: string;
  company: string;
  service: ServiceOption;
  budget: BudgetOption;
  timeline: TimelineOption;
  details: string;
  website: string;
}

export type ContactValidationResult =
  | { valid: true; data: ContactSubmission }
  | { valid: false; errors: Record<string, string> };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SERVICE_QUERY_ALIASES: Record<string, ServiceOption> = {
  "business website": "New Website",
  "corporate website": "New Website",
  "startup website": "New Website",
  "e-commerce website": "New Website",
  "landing page": "New Website",
  "custom web experience": "New Website",
  "web design": "New Website",
  "website redesign": "Website Redesign",
  automation: "Business Automation",
  "business automation": "Business Automation",
  "website + automation": "Website + Automation",
  "new website": "New Website",
  other: "Other",
};

/**
 * Maps a `?service=` query parameter (including specific service names from
 * `src/data/services.ts`) to a valid `ServiceOption` if possible.
 */
export function resolveServiceParam(value: string | null | undefined): ServiceOption | "" {
  if (!value) return "";
  const trimmed = value.trim();
  if ((SERVICE_OPTIONS as readonly string[]).includes(trimmed)) {
    return trimmed as ServiceOption;
  }
  return SERVICE_QUERY_ALIASES[trimmed.toLowerCase()] ?? "";
}

export function validateContactInput(input: unknown): ContactValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      valid: false,
      errors: { form: "Invalid enquiry payload." },
    };
  }

  const raw = input as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const fullName = typeof raw.fullName === "string" ? raw.fullName.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const company = typeof raw.company === "string" ? raw.company.trim() : "";
  const service = typeof raw.service === "string" ? raw.service.trim() : "";
  const budget = typeof raw.budget === "string" ? raw.budget.trim() : "";
  const timeline = typeof raw.timeline === "string" ? raw.timeline.trim() : "";
  const details = typeof raw.details === "string" ? raw.details.trim() : "";
  const website = typeof raw.website === "string" ? raw.website.trim() : "";

  if (fullName.length < 2) {
    errors.fullName = "Please enter your name (at least 2 characters).";
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!(SERVICE_OPTIONS as readonly string[]).includes(service)) {
    errors.service = "Please select a service.";
  }

  if (!(BUDGET_OPTIONS as readonly string[]).includes(budget)) {
    errors.budget = "Please select an estimated budget range.";
  }

  if (!(TIMELINE_OPTIONS as readonly string[]).includes(timeline)) {
    errors.timeline = "Please select a target timeline.";
  }

  if (details.length < 15) {
    errors.details = "Please share a bit more about your project (at least 15 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      fullName,
      email,
      company,
      service: service as ServiceOption,
      budget: budget as BudgetOption,
      timeline: timeline as TimelineOption,
      details,
      website,
    },
  };
}
