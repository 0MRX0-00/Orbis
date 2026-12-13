export const SITE_BRAND = {
  name: "Orbis",
  wordmark: "ORBIS",
  tagline: "Creative Technology & Digital Worlds Studio",
  domain: "orbis.studio",
  email: "hello@orbis.studio",
  phonePlaceholder: "+1 (000) 000-0000 [Placeholder]",
  locationPlaceholder: "Remote-First Studio — Worldwide [Editable]",
  copyrightYear: "2026",
  availabilityNote: "Accepting Select Q1–Q2 Commissions [Editable]",
} as const;

export const NAV_LINKS = [
  { label: "WORK", href: "/#work", id: "work" },
  { label: "SERVICES", href: "/#services", id: "services" },
  { label: "ABOUT", href: "/#about", id: "about" },
  { label: "CONTACT", href: "/#contact", id: "contact" },
] as const;

export const HERO_CONTENT = {
  statement: "WE CREATE DIGITAL WORLDS.",
  supporting: "Where imagination meets technology.",
  interactionHintDesktop: "MOVE TO DISTURB THE FIELD",
  interactionHintTouch: "DRAG TO EXPLORE",
  scrollCue: "SCROLL TO ENTER",
} as const;

export type WorldGeometryKind =
  | "kinetic-rings"
  | "culinary-ribbon"
  | "prism-atelier"
  | "monolith-estate"
  | "orbital-enterprise";

export interface ProjectWorld {
  slug: string;
  index: string;
  name: string;
  industry: string;
  year: string;
  isConcept: true;
  shortDescription: string;
  overview: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  technologies: string[];
  services: string[];
  worldConfig: {
    geometry: WorldGeometryKind;
    primaryHex: string;
    secondaryHex: string;
    fogHex: string;
    particleSpeed: number;
    cameraOffset: [number, number, number];
  };
}

export type ConceptProject = ProjectWorld;

export const PORTFOLIO_WORLDS: ProjectWorld[] = [
  {
    slug: "kineta-labs",
    index: "01",
    name: "Kineta Labs",
    industry: "Fitness [Concept]",
    year: "2026 Concept",
    isConcept: true,
    shortDescription:
      "A high-velocity performance and recovery ecosystem built around kinetic telemetry, rhythmic motion, and tactile membership onboarding.",
    overview:
      "Demonstration concept exploring how next-generation athletic clubs can translate biometric momentum into an unmistakable interactive digital flagship.",
    challenge:
      "Fitness platforms typically rely on repetitive stock imagery and static class schedules that fail to communicate physical energy or precision coaching.",
    approach:
      "We structured a spatial experience driven by concentric kinetic rings, real-time schedule filtering, and frictionless membership conversion paths.",
    deliverables: [
      "Spatial Brand Flagship",
      "Interactive Class & Telemetry UI",
      "Conversion-Focused Membership Flow",
    ],
    technologies: ["Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    services: ["Business Website Development", "UI/UX Design", "Landing Pages"],
    worldConfig: {
      geometry: "kinetic-rings",
      primaryHex: "#2d8b8f",
      secondaryHex: "#38bdf8",
      fogHex: "#050a0d",
      particleSpeed: 1.15,
      cameraOffset: [0.35, 0.12, 0],
    },
  },
  {
    slug: "nocturne-table",
    index: "02",
    name: "Nocturne Table",
    industry: "Restaurants [Concept]",
    year: "2026 Concept",
    isConcept: true,
    shortDescription:
      "An atmospheric fine-dining digital world pairing nocturnal restraint, seasonal tasting narratives, and seamless table reservation flow.",
    overview:
      "Concept study showing how hospitality brands can evoke evening ambiance and culinary craft online without heavy video payloads.",
    challenge:
      "Hospitality websites often bury menus and reservation actions inside PDF downloads and sluggish full-bleed slideshows.",
    approach:
      "A fluid ribbon sculpture sets a calm editorial cadence while structured tasting menus, private dining briefs, and instant booking remain one tap away.",
    deliverables: [
      "Editorial Dining Flagship",
      "Interactive Tasting Menu System",
      "Instant Reservation Architecture",
    ],
    technologies: ["Next.js", "TypeScript", "Three.js", "Lenis", "Tailwind CSS"],
    services: ["Business Website Development", "UI/UX Design", "Website Redesign"],
    worldConfig: {
      geometry: "culinary-ribbon",
      primaryHex: "#94a3b8",
      secondaryHex: "#2d8b8f",
      fogHex: "#080a0d",
      particleSpeed: 0.72,
      cameraOffset: [-0.3, 0.18, 0.1],
    },
  },
  {
    slug: "velora-atelier",
    index: "03",
    name: "Velora Atelier",
    industry: "E-Commerce [Concept]",
    year: "2026 Concept",
    isConcept: true,
    shortDescription:
      "A sculptural headless commerce experience uniting architectural product framing, refractive preview stages, and zero-latency cart transitions.",
    overview:
      "Demonstration concept built to show how modern commerce brands can replace generic grid templates with curated spatial storytelling.",
    challenge:
      "Conventional online storefronts flatten brand distinction and introduce layout shift during variant selection and mobile checkout.",
    approach:
      "We engineered a crystalline showcase stage synchronized with instant variant switching, crisp metallic typography, and resilient API-backed cart state.",
    deliverables: [
      "Headless Storefront Architecture",
      "Spatial Product Lookbook",
      "Mobile-First Checkout Experience",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Three.js", "Rust"],
    services: ["E-Commerce Development", "UI/UX Design", "Custom Web Applications"],
    worldConfig: {
      geometry: "prism-atelier",
      primaryHex: "#38bdf8",
      secondaryHex: "#cbd5e1",
      fogHex: "#05080f",
      particleSpeed: 0.95,
      cameraOffset: [0.25, -0.08, 0.15],
    },
  },
  {
    slug: "monolith-living",
    index: "04",
    name: "Monolith Living",
    industry: "Real Estate [Concept]",
    year: "2026 Concept",
    isConcept: true,
    shortDescription:
      "An architectural residence showcase combining quiet brutalist proportions, floorplan clarity, and private inquiry orchestration.",
    overview:
      "Concept world crafted for architectural developments that demand permanence, spatial calm, and high-trust buyer inquiry workflows.",
    challenge:
      "Property portals frequently overwhelm prospective buyers with cluttered badges and slow gallery embeds that obscure architectural intent.",
    approach:
      "Monolithic 3D massing frames the narrative while structured residence specs, neighborhood telemetry, and direct advisor scheduling stay effortless.",
    deliverables: [
      "Development Showcase Platform",
      "Interactive Residence Explorer",
      "Private Inquiry & Dossier Portal",
    ],
    technologies: ["Next.js", "TypeScript", "GSAP", "Three.js", "PostgreSQL"],
    services: ["Business Website Development", "Landing Pages", "UI/UX Design"],
    worldConfig: {
      geometry: "monolith-estate",
      primaryHex: "#64748b",
      secondaryHex: "#2d8b8f",
      fogHex: "#070a0d",
      particleSpeed: 0.6,
      cameraOffset: [-0.2, 0.25, -0.1],
    },
  },
  {
    slug: "aether-systems",
    index: "05",
    name: "Aether Systems",
    industry: "Corporate Websites [Concept]",
    year: "2026 Concept",
    isConcept: true,
    shortDescription:
      "An enterprise technology presence uniting multi-region clarity, precision systems diagrams, and a high-throughput Rust inquiry core.",
    overview:
      "Demonstration concept illustrating how B2B technology companies can project engineering authority with clarity and interactive restraint.",
    challenge:
      "Enterprise websites often suffer from bloated marketing copy, inconsistent design tokens, and sluggish client-side bundles.",
    approach:
      "An orbital systems motif pairs with disciplined typographic hierarchy, structured product documentation entry points, and strongly typed backend services.",
    deliverables: [
      "Enterprise Web Platform",
      "Design System & Token Library",
      "Typed API & Inquiry Pipeline",
    ],
    technologies: ["Next.js", "TypeScript", "Three.js", "Rust", "Axum", "PostgreSQL"],
    services: ["Custom Web Applications", "Business Website Development", "Website Redesign"],
    worldConfig: {
      geometry: "orbital-enterprise",
      primaryHex: "#0ea5e9",
      secondaryHex: "#94a3b8",
      fogHex: "#05080c",
      particleSpeed: 1.05,
      cameraOffset: [0, 0.15, 0.2],
    },
  },
];

export const CONCEPT_PROJECTS = PORTFOLIO_WORLDS;

export type ServiceGeometryType =
  | "cube-frame"
  | "prism-core"
  | "layered-planes"
  | "beacon-cone"
  | "octa-node"
  | "morph-torus";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  geometryType: ServiceGeometryType;
  accentHex: string;
  contactProjectType: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "business-website-development",
    index: "01",
    title: "Business Website Development",
    tagline: "Flagship web platforms engineered for speed, clarity, and authority",
    description:
      "Bespoke company websites combining disciplined editorial architecture, fluid motion choreography, and production-grade technical SEO.",
    deliverables: ["Next.js App Router", "Editorial Motion System", "Technical SEO & Schema"],
    geometryType: "cube-frame",
    accentHex: "#38bdf8",
    contactProjectType: "Business Website Development",
  },
  {
    id: "ecommerce-development",
    index: "02",
    title: "E-Commerce Development",
    tagline: "High-craft storefronts built to elevate brand desire and conversion",
    description:
      "Headless commerce architectures with instant product transitions, tactile lookbooks, and streamlined mobile checkout flows.",
    deliverables: ["Headless Storefront", "Product Storytelling", "Fast Checkout UX"],
    geometryType: "prism-core",
    accentHex: "#2d8b8f",
    contactProjectType: "E-Commerce Development",
  },
  {
    id: "ui-ux-design",
    index: "03",
    title: "UI/UX Design",
    tagline: "Systematic interfaces with unmistakable spatial personality",
    description:
      "Design systems, interactive prototypes, and typographic hierarchies tailored to make complex digital products effortless.",
    deliverables: ["Design Systems", "Interactive Prototypes", "User Journey Flows"],
    geometryType: "layered-planes",
    accentHex: "#cbd5e1",
    contactProjectType: "UI/UX Design",
  },
  {
    id: "landing-pages",
    index: "04",
    title: "Landing Pages",
    tagline: "Campaign launches engineered to capture immediate attention",
    description:
      "Focused product and launch pages pairing sharp positioning, scroll-driven reveals, and frictionless inquiry capture.",
    deliverables: ["Launch Narrative", "Scroll Choreography", "Lead Capture Flows"],
    geometryType: "beacon-cone",
    accentHex: "#0ea5e9",
    contactProjectType: "Landing Pages",
  },
  {
    id: "custom-web-applications",
    index: "05",
    title: "Custom Web Applications",
    tagline: "Full-stack software backed by resilient Rust and TypeScript cores",
    description:
      "Interactive portals, operational consoles, and bespoke web tools powered by strongly typed APIs and PostgreSQL persistence.",
    deliverables: ["TypeScript Frontend", "Rust / Axum Services", "PostgreSQL Data Layer"],
    geometryType: "octa-node",
    accentHex: "#38bdf8",
    contactProjectType: "Custom Web Applications",
  },
  {
    id: "website-redesign",
    index: "06",
    title: "Website Redesign",
    tagline: "Transforming legacy sites into category-leading digital worlds",
    description:
      "Complete visual, structural, and performance overhauls that remove bloat, sharpen positioning, and restore mobile craft.",
    deliverables: ["UX & Speed Audit", "Visual Direction Overhaul", "Modern Stack Migration"],
    geometryType: "morph-torus",
    accentHex: "#2d8b8f",
    contactProjectType: "Website Redesign",
  },
];

export const ABOUT_CONTENT: {
  eyebrow: string;
  statement: string;
  supporting: string;
  manifesto: string[];
  pillars: { label: string; value: string }[];
} = {
  eyebrow: "ABOUT ORBIS — STUDIO PROFILE [EDITABLE]",
  statement: "WE THINK BEYOND THE SCREEN.",
  supporting:
    "We combine design, technology and creativity to build digital experiences that matter.",
  manifesto: [
    "Orbis is an independent creative technology studio building expressive websites, interactive 3D worlds, and resilient full-stack applications for ambitious teams.",
    "Every engagement pairs restrained visual craft with disciplined systems engineering — ensuring high-impact motion feels effortless across desktop and mobile.",
  ],
  pillars: [
    { label: "DISCIPLINE", value: "Design + Code" },
    { label: "ARCHITECTURE", value: "Next.js + Rust" },
    { label: "EXECUTION", value: "Craft-First" },
  ],
};

export const CONTACT_OPTIONS = {
  projectTypes: SERVICES.map((s) => s.contactProjectType),
  budgets: [
    "Under $5,000 [Placeholder]",
    "$5,000 – $15,000",
    "$15,000 – $35,000",
    "$35,000+",
    "Let's Discuss",
  ],
} as const;

export const SOCIAL_LINKS = [
  { label: "GitHub [Placeholder]", href: "#contact" },
  { label: "LinkedIn [Placeholder]", href: "#contact" },
  { label: "X / Twitter [Placeholder]", href: "#contact" },
  { label: "Dribbble [Placeholder]", href: "#contact" },
] as const;
