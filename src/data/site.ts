export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ContactConfig {
  /** Replace with your live studio email address before launch. */
  email: string;
  /** Replace with your studio phone number or remove if email-only. */
  phone: string;
  /** Replace with your primary operating city / timezone. */
  location: string;
  /** Replace with your current booking window. */
  availability: string;
  /** Replace placeholder URLs with your active social profiles. */
  socials: SocialLink[];
}

export interface WhyOrbisPillar {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export interface ProcessStep {
  index: string;
  phase: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface TechnologyItem {
  name: string;
  role: string;
}

export interface TechnologyGroup {
  id: "web-design" | "automation";
  label: string;
  description: string;
  items: TechnologyItem[];
}

export interface StudioStandard {
  index: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const brand = {
  name: "ORBiS",
  tagline: "Web Design & Business Automation Studio",
  philosophy: "Beautiful websites. Smarter business operations.",
  shortDescription:
    "We design high-craft websites and build connected automation systems so your digital presence and daily operations move as one.",
  copyrightYear: new Date().getFullYear(),
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const contactConfig: ContactConfig = {
  // OWNER CONFIG: Replace these placeholder values with your live studio details.
  email: "hello@orbis.studio",
  phone: "+1 (555) 014-8920",
  location: "Remote · North America & Europe",
  availability: "Booking new projects for Q2 / Q3",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/orbis-studio",
      handle: "@orbis-studio",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/company/orbis-studio",
      handle: "ORBiS Studio",
    },
    {
      label: "X",
      href: "https://x.com/orbisstudio",
      handle: "@orbisstudio",
    },
  ],
};

export const whyOrbis: WhyOrbisPillar[] = [
  {
    index: "01",
    title: "Design and Systems Under One Roof",
    summary:
      "Your website is not an isolated brochure—it is the front door to your CRM, calendar, and client onboarding.",
    detail:
      "Instead of hiring a visual agency and then paying another contractor to wire up forms and follow-ups, ORBiS architects both together from day one.",
  },
  {
    index: "02",
    title: "Editorial Craft, Engineered Speed",
    summary:
      "Bespoke typography, deliberate motion, and clean Next.js architecture without bloated templates.",
    detail:
      "Every layout is built with semantic HTML, accessible contrast, and fast page loads so visitors stay engaged and convert naturally.",
  },
  {
    index: "03",
    title: "Zero-Busywork Operations",
    summary:
      "Eliminate manual copy-pasting between web forms, spreadsheets, inboxes, and scheduling tools.",
    detail:
      "We map your repetitive handoffs and replace them with reliable, observable workflows that notify the right person at the right moment.",
  },
  {
    index: "04",
    title: "Owned Code, Transparent Handoff",
    summary:
      "No proprietary lock-in or black-box retainers—you own your repository, workflows, and documentation.",
    detail:
      "Every engagement concludes with clear runbooks, environment configuration, and a walkthrough so your team can operate with confidence.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    phase: "Audit & Architecture",
    title: "Map the site and the handoffs behind it",
    summary:
      "We examine how visitors discover your offer, where inquiries stall, and which manual tasks slow down your team.",
    deliverable: "Site blueprint & workflow specification",
  },
  {
    index: "02",
    phase: "Interface & Experience",
    title: "Design a clear, high-trust web presence",
    summary:
      "We craft custom layouts, copy hierarchy, and interactive flows tailored to your positioning and buyer journey.",
    deliverable: "Interactive prototype & responsive UI system",
  },
  {
    index: "03",
    phase: "Build & Automation",
    title: "Engineer the site and connect your tools",
    summary:
      "We develop the production Next.js application alongside webhook, CRM, email, and calendar automations.",
    deliverable: "Production web app & tested automation pipelines",
  },
  {
    index: "04",
    phase: "Launch & Handoff",
    title: "Deploy, verify, and document every trigger",
    summary:
      "We run end-to-end checks on forms, notifications, and performance before handing over full documentation.",
    deliverable: "Live deployment, runbooks & team walkthrough",
  },
];

export const technologies: TechnologyGroup[] = [
  {
    id: "web-design",
    label: "Web Design & Frontend",
    description:
      "Modern, maintainable web foundations built for speed, clarity, and editorial precision.",
    items: [
      { name: "Next.js", role: "App Router framework & SSR/SSG" },
      { name: "React", role: "Interactive component architecture" },
      { name: "TypeScript", role: "End-to-end type safety" },
      { name: "Tailwind CSS", role: "Design-token styling system" },
      { name: "Framer Motion", role: "Choreographed, reduced-motion-safe UI" },
    ],
  },
  {
    id: "automation",
    label: "Business Automation & Integrations",
    description:
      "Reliable API-driven connections linking your website to the tools your team already uses.",
    items: [
      { name: "REST & Webhooks", role: "Event-driven API orchestration" },
      { name: "CRM Integrations", role: "Lead routing, tagging & pipeline sync" },
      { name: "Email Workflows", role: "Transactional & follow-up sequences" },
      { name: "Calendar & Booking", role: "Automated scheduling & reminders" },
    ],
  },
];

export const studioStandards: StudioStandard[] = [
  {
    index: "01",
    title: "Honest Scope & Clear Milestones",
    description:
      "Every project starts with a written scope defining pages, workflows, integrations, and timeline—no surprise retainers.",
  },
  {
    index: "02",
    title: "Accessible & Performance-First",
    description:
      "Keyboard navigation, semantic markup, reduced-motion support, and fast load times are baseline requirements, never add-ons.",
  },
  {
    index: "03",
    title: "Fail-Safe Automation Design",
    description:
      "Workflows are built with validation, fallback logging, and human-readable alerts so no lead or booking silently disappears.",
  },
  {
    index: "04",
    title: "No Fabricated Proof",
    description:
      "Until client case studies are cleared for publication, all studio showcases are transparently labeled as Concept Studies.",
  },
];

/**
 * Intentionally empty until real, verified client testimonials are available.
 * Do not add placeholder or fabricated quotes.
 */
export const testimonials: Testimonial[] = [];
