export type ProjectCategory = "Web Design" | "Automation";

export interface ProjectVisualTheme {
  surface: string;
  accent: string;
  ink: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  isConcept: true;
  conceptLabel: "CONCEPT STUDY";
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  technologies: string[];
  /** Framed as intended UX or operational outcomes—never fabricated client metrics. */
  targetOutcomes: string[];
  visualTheme: ProjectVisualTheme;
  featured: boolean;
  workflowId?: string;
}

export const projects: Project[] = [
  {
    slug: "kestrel-architecture",
    title: "Kestrel Architecture",
    subtitle: "Editorial portfolio and private consultation intake for an architectural practice",
    category: "Web Design",
    isConcept: true,
    conceptLabel: "CONCEPT STUDY",
    summary:
      "A calm, grid-disciplined website concept designed to showcase built spaces with architectural restraint while qualifying residential and commercial inquiries.",
    challenge:
      "Architecture firms often bury project context in heavy PDFs or slow image carousels while routing all inquiries to a generic email address.",
    approach:
      "Structured a typographic index of spatial studies paired with a multi-step project scope intake that captures site location, timeline, and budget range before booking.",
    deliverables: [
      "Editorial portfolio layout & spatial index",
      "Project detail template with material & site notes",
      "Structured consultation intake form",
      "Automated inquiry summary & calendar handoff",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    targetOutcomes: [
      "Intended to present large-format architectural imagery without sacrificing page load speed",
      "Designed to pre-qualify consultation requests before principal review",
      "Built to keep typography and project metadata legible across mobile and desktop viewports",
    ],
    visualTheme: {
      surface: "#EAE5DA",
      accent: "#D94826",
      ink: "#111110",
    },
    featured: true,
  },
  {
    slug: "verve-roasters",
    title: "Verve Roasters",
    subtitle: "Direct-to-consumer coffee storefront with subscription & wholesale inquiry routing",
    category: "Web Design",
    isConcept: true,
    conceptLabel: "CONCEPT STUDY",
    summary:
      "A tactile specialty coffee storefront concept pairing origin storytelling with clear roast-profile filtering and separate wholesale lead routing.",
    challenge:
      "Specialty food brands frequently struggle to serve both individual retail buyers and wholesale cafe partners on a single cohesive site.",
    approach:
      "Created a dual-path storefront experience: fast retail browsing with clear tasting notes, plus a dedicated wholesale application that triggers automated sample-kit follow-ups.",
    deliverables: [
      "Custom storefront & roast catalog UI",
      "Product detail view with brew-guide metadata",
      "Wholesale partner intake & routing flow",
      "Order & sample-request notification templates",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "REST & Webhooks"],
    targetOutcomes: [
      "Intended to separate retail checkout clarity from B2B wholesale qualification",
      "Designed to surface roast origin and brew notes without visual clutter",
      "Built to automate wholesale sample follow-up notifications upon submission",
    ],
    visualTheme: {
      surface: "#1A1A18",
      accent: "#D94826",
      ink: "#F4F1EA",
    },
    featured: true,
  },
  {
    slug: "solstice-health",
    title: "Solstice Health",
    subtitle: "Patient-first clinic website with accessible service navigation and appointment triage",
    category: "Web Design",
    isConcept: true,
    conceptLabel: "CONCEPT STUDY",
    summary:
      "A warm, high-contrast healthcare practice concept built around calm readability, practitioner profiles, and frictionless appointment requests.",
    challenge:
      "Clinic websites are often overwhelming to navigate on mobile, with buried insurance details and confusing booking paths.",
    approach:
      "Designed an accessible, plain-language service directory with clear practitioner bios and a guided booking triage that routes patients to the right care coordinator.",
    deliverables: [
      "Accessible, high-contrast patient portal UI",
      "Service & practitioner directory",
      "Guided appointment request workflow",
      "Automated patient confirmation & reminder flow",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Calendar & Booking"],
    targetOutcomes: [
      "Intended to reduce patient confusion when choosing between clinic services",
      "Designed for WCAG-conscious contrast, keyboard navigation, and mobile legibility",
      "Built to route appointment requests to the appropriate care coordinator automatically",
    ],
    visualTheme: {
      surface: "#EAE5DA",
      accent: "#1F5C4A",
      ink: "#111110",
    },
    featured: false,
  },
  {
    slug: "inbound-lead-engine",
    title: "Inbound Lead Engine",
    subtitle: "Automated web-to-CRM qualification, owner routing, and instant prospect follow-up",
    category: "Automation",
    isConcept: true,
    conceptLabel: "CONCEPT STUDY",
    summary:
      "An end-to-end lead operations concept that validates website inquiries, scores fit, creates structured CRM deals, and alerts the assigned owner.",
    challenge:
      "Growing service teams lose qualified prospects when form submissions land in an unmonitored inbox and wait for manual CRM entry.",
    approach:
      "Architected a webhook-driven pipeline with schema validation, deduplication, priority routing rules, and an immediate tailored acknowledgment email.",
    deliverables: [
      "Validated Next.js contact API endpoint",
      "Lead scoring & owner routing logic",
      "CRM deal upsert & field mapping",
      "Instant team alert & prospect confirmation",
    ],
    technologies: ["TypeScript", "REST & Webhooks", "CRM Integrations", "Email Workflows"],
    targetOutcomes: [
      "Intended to eliminate manual copy-pasting from web forms into CRM pipelines",
      "Designed to give every inbound prospect a clear, timely acknowledgment",
      "Built with fallback logging so no submission is lost if a downstream API is busy",
    ],
    visualTheme: {
      surface: "#1A1A18",
      accent: "#D94826",
      ink: "#F4F1EA",
    },
    featured: true,
    workflowId: "lead-capture-management",
  },
  {
    slug: "zero-touch-booking-desk",
    title: "Zero-Touch Booking Desk",
    subtitle: "Connected calendar scheduling, intake enrichment, and automated call reminders",
    category: "Automation",
    isConcept: true,
    conceptLabel: "CONCEPT STUDY",
    summary:
      "A scheduling automation concept that turns confirmed calendar slots into prepared discovery calls with synced CRM stages and timed reminders.",
    challenge:
      "Teams waste hours coordinating availability over email and still enter discovery calls without context on the prospect's needs.",
    approach:
      "Connected booking webhooks to an enrichment step that attaches intake answers to the calendar brief, updates the CRM stage, and queues a 24-hour reminder.",
    deliverables: [
      "Calendar webhook listener & timezone normalization",
      "Intake-to-brief assembly logic",
      "Automated CRM stage progression",
      "Confirmation & 24-hour reminder sequence",
    ],
    technologies: ["REST & Webhooks", "Calendar & Booking", "CRM Integrations", "Email Workflows"],
    targetOutcomes: [
      "Intended to remove manual scheduling back-and-forth for discovery calls",
      "Designed to ensure every call starts with full prospect context attached",
      "Built to reduce missed appointments through clear, timely reminders",
    ],
    visualTheme: {
      surface: "#EAE5DA",
      accent: "#1F5C4A",
      ink: "#111110",
    },
    featured: false,
    workflowId: "appointment-booking-workflows",
  },
  {
    slug: "ops-pulse-reporting",
    title: "Ops Pulse Reporting",
    subtitle: "Scheduled weekly digest aggregating web inquiries, bookings, and pipeline status",
    category: "Automation",
    isConcept: true,
    conceptLabel: "CONCEPT STUDY",
    summary:
      "An operational reporting concept that compiles weekly website, CRM, and calendar activity into a single readable Monday morning brief.",
    challenge:
      "Founders and operations leads often spend hours each week reconciling spreadsheets just to see how inquiries and bookings are trending.",
    approach:
      "Designed a scheduled aggregation workflow that pulls structured counts from web forms, CRM stages, and booking logs and formats a clean HTML digest.",
    deliverables: [
      "Scheduled weekly aggregation trigger",
      "Multi-source data normalization & summary",
      "Anomaly & stalled-lead check",
      "Formatted executive email / channel digest",
    ],
    technologies: ["TypeScript", "REST & Webhooks", "CRM Integrations", "Email Workflows"],
    targetOutcomes: [
      "Intended to replace manual Monday morning spreadsheet reporting",
      "Designed to surface stalled inquiries and booking trends in one scannable digest",
      "Built to keep leadership informed without adding another dashboard to check",
    ],
    visualTheme: {
      surface: "#1A1A18",
      accent: "#1F5C4A",
      ink: "#F4F1EA",
    },
    featured: false,
    workflowId: "business-reporting-workflows",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
