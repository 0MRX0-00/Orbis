export interface WebDesignService {
  id: string;
  index: string;
  title: string;
  idealFor: string;
  summary: string;
  businessValue: string;
  deliverables: string[];
  contactService: string;
}

export type WorkflowNodeRole = "trigger" | "logic" | "action";

export interface WorkflowNode {
  id: string;
  label: string;
  role: WorkflowNodeRole;
  toolHint: string;
  statusText: string;
  samplePayload: Record<string, string | number | boolean | string[]>;
}

export interface WorkflowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface AutomationWorkflow {
  id: string;
  index: string;
  title: string;
  category: string;
  problem: string;
  processSummary: string;
  benefit: string;
  triggerLabel: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export const webDesignServices: WebDesignService[] = [
  {
    id: "business-websites",
    index: "01",
    title: "Business Websites",
    idealFor: "Service firms, local practices, and growing B2B companies",
    summary:
      "Clear, high-trust websites that explain what you do, who you serve, and how to book or inquire in seconds.",
    businessValue:
      "Turns casual visitors into qualified inquiries while routing every submission directly into your inbox or CRM.",
    deliverables: [
      "Custom multi-page Next.js architecture",
      "Conversion-focused copy & service hierarchy",
      "Mobile-first responsive layout & SEO metadata",
      "Connected contact & inquiry routing",
    ],
    contactService: "Business Website",
  },
  {
    id: "corporate-websites",
    index: "02",
    title: "Corporate Websites",
    idealFor: "Established organizations, multi-team companies, and consultancies",
    summary:
      "Authoritative digital flagships built to communicate credibility across leadership, investors, partners, and enterprise buyers.",
    businessValue:
      "Unifies brand perception with structured content, clear navigation, and reliable technical governance.",
    deliverables: [
      "Scalable design system & component library",
      "Leadership, capabilities & resource architecture",
      "WCAG-conscious accessibility & performance tuning",
      "Multi-department routing for inbound inquiries",
    ],
    contactService: "Corporate Website",
  },
  {
    id: "startup-websites",
    index: "03",
    title: "Startup Websites",
    idealFor: "Seed-to-Series B teams launching products or sharpening positioning",
    summary:
      "Sharp, fast-moving product narratives designed to make complex software or services immediately legible.",
    businessValue:
      "Accelerates waitlist signups, demo requests, and investor clarity without months of agency overhead.",
    deliverables: [
      "Product storytelling & interactive feature showcases",
      "Waitlist, demo-booking & CRM lead capture",
      "Modular landing sections for rapid iteration",
      "Analytics & webhook event instrumentation",
    ],
    contactService: "Startup Website",
  },
  {
    id: "ecommerce-websites",
    index: "04",
    title: "E-commerce Websites",
    idealFor: "Specialty brands, curated catalogs, and direct-to-consumer stores",
    summary:
      "Editorial storefronts that balance tactile product presentation with frictionless browsing and checkout.",
    businessValue:
      "Reduces cart abandonment and connects order events to inventory alerts, fulfillment, and customer follow-ups.",
    deliverables: [
      "Custom storefront & product detail architecture",
      "Filtered catalog browsing & cart experience",
      "Order confirmation & post-purchase email triggers",
      "Inventory & customer data sync readiness",
    ],
    contactService: "E-commerce Website",
  },
  {
    id: "landing-pages",
    index: "05",
    title: "Landing Pages",
    idealFor: "Campaign launches, lead magnets, flagship offers, and paid traffic",
    summary:
      "Focused single-purpose pages engineered to hold attention, answer objections, and drive one clear action.",
    businessValue:
      "Improves campaign efficiency by pairing focused messaging with instant lead qualification and follow-up.",
    deliverables: [
      "Single-goal narrative & objection-handling layout",
      "Fast-loading above-the-fold visual hierarchy",
      "Embedded lead capture or booking trigger",
      "Automated confirmation & CRM tagging",
    ],
    contactService: "Landing Page",
  },
  {
    id: "website-redesign",
    index: "06",
    title: "Website Redesign",
    idealFor: "Businesses outgrowing dated templates or fragmented legacy sites",
    summary:
      "A ground-up visual and technical overhaul that preserves your hard-won SEO equity while modernizing UX and speed.",
    businessValue:
      "Replaces sluggish, hard-to-edit pages with a cohesive system that reflects your current standard of work.",
    deliverables: [
      "UX, speed & content structure audit",
      "URL redirect mapping to protect search rankings",
      "Refreshed visual identity & responsive rebuild",
      "Upgraded form & workflow integrations",
    ],
    contactService: "Website Redesign",
  },
  {
    id: "custom-web-experiences",
    index: "07",
    title: "Custom Web Experiences",
    idealFor: "Brands needing interactive calculators, configurators, or bespoke UI",
    summary:
      "Tailored interactive tools, scrollytelling narratives, and data-rich interfaces built cleanly in React and Framer Motion.",
    businessValue:
      "Differentiates your brand with memorable utility—turning passive visitors into active participants.",
    deliverables: [
      "Bespoke interactive UI & state architecture",
      "Choreographed motion with reduced-motion support",
      "Custom API or dataset integration",
      "Accessible keyboard & screen-reader support",
    ],
    contactService: "Custom Web Experience",
  },
];

export const automationWorkflows: AutomationWorkflow[] = [
  {
    id: "lead-capture-management",
    index: "01",
    title: "Lead Capture & Management",
    category: "Sales Pipeline",
    problem:
      "Inbound leads sit in shared inboxes for hours without ownership, context, or priority scoring.",
    processSummary:
      "Captures website inquiries, enriches and scores them by service fit, routes to the right owner, and logs the record in your CRM.",
    benefit:
      "Every prospect receives a fast, organized response and zero inquiries slip through the cracks.",
    triggerLabel: "Website Form Submitted",
    nodes: [
      {
        id: "trigger",
        label: "Web Inquiry Received",
        role: "trigger",
        toolHint: "Next.js Contact API",
        statusText: "Payload validated",
        samplePayload: {
          source: "orbis.studio/contact",
          company: "Northwind Studio",
          service: "Business Website + CRM",
          budgetTier: "10k-20k",
        },
      },
      {
        id: "logic",
        label: "Qualify & Route Owner",
        role: "logic",
        toolHint: "Routing Rules",
        statusText: "Priority: High · Assigned",
        samplePayload: {
          qualified: true,
          routeTo: "Solutions Lead",
          slaMinutes: 15,
        },
      },
      {
        id: "action-crm",
        label: "Upsert CRM Deal",
        role: "action",
        toolHint: "CRM API",
        statusText: "Deal #4821 created",
        samplePayload: {
          stage: "New Inquiry",
          owner: "Solutions Lead",
          tagged: "web-automation",
        },
      },
      {
        id: "action-alert",
        label: "Notify Team Channel",
        role: "action",
        toolHint: "Webhook / Email",
        statusText: "Alert dispatched",
        samplePayload: {
          channel: "#new-inquiries",
          delivered: true,
        },
      },
    ],
    edges: [
      { from: "trigger", to: "logic", label: "Validate" },
      { from: "logic", to: "action-crm", label: "Sync" },
      { from: "logic", to: "action-alert", label: "Alert" },
    ],
  },
  {
    id: "automatic-customer-followups",
    index: "02",
    title: "Automatic Customer Follow-ups",
    category: "Client Experience",
    problem:
      "Prospects wait days for a basic confirmation or next step after requesting information.",
    processSummary:
      "Sends an immediate, context-aware acknowledgment with relevant resources and schedules a timed check-in if no call is booked.",
    benefit:
      "Maintains momentum from the first minute without requiring manual copy-paste emails from your team.",
    triggerLabel: "Inquiry Logged",
    nodes: [
      {
        id: "trigger",
        label: "New Lead Logged",
        role: "trigger",
        toolHint: "CRM / Webhook",
        statusText: "Event received",
        samplePayload: {
          contactEmail: "alex@example.com",
          requestedTopic: "Website Redesign",
        },
      },
      {
        id: "logic",
        label: "Check Booking Status",
        role: "logic",
        toolHint: "Delay & Condition",
        statusText: "No call booked yet",
        samplePayload: {
          calendarBooked: false,
          templateKey: "redesign-intro",
        },
      },
      {
        id: "action-email",
        label: "Send Tailored Follow-up",
        role: "action",
        toolHint: "Resend / Email API",
        statusText: "Email delivered",
        samplePayload: {
          subject: "Next steps for your website redesign",
          includesBookingLink: true,
        },
      },
    ],
    edges: [
      { from: "trigger", to: "logic", label: "Evaluate" },
      { from: "logic", to: "action-email", label: "Send" },
    ],
  },
  {
    id: "appointment-booking-workflows",
    index: "03",
    title: "Appointment Booking Workflows",
    category: "Scheduling",
    problem:
      "Back-and-forth scheduling emails waste time and lead to missed discovery calls.",
    processSummary:
      "Syncs booking confirmations to your calendar, creates the meeting room, updates the CRM stage, and sends timed reminders.",
    benefit:
      "Fewer no-shows and a polished, zero-friction booking experience for clients.",
    triggerLabel: "Slot Confirmed",
    nodes: [
      {
        id: "trigger",
        label: "Calendar Slot Booked",
        role: "trigger",
        toolHint: "Calendar Webhook",
        statusText: "Time slot locked",
        samplePayload: {
          attendee: "jordan@client.co",
          slotUtc: "2026-05-14T15:00:00Z",
        },
      },
      {
        id: "logic",
        label: "Prepare Brief & Links",
        role: "logic",
        toolHint: "Workflow Engine",
        statusText: "Agenda assembled",
        samplePayload: {
          timezoneNormalized: true,
          intakeAttached: true,
        },
      },
      {
        id: "action-cal",
        label: "Send Invite & Reminder",
        role: "action",
        toolHint: "Calendar + Email",
        statusText: "24h reminder queued",
        samplePayload: {
          inviteSent: true,
          reminderScheduled: true,
        },
      },
    ],
    edges: [
      { from: "trigger", to: "logic", label: "Enrich" },
      { from: "logic", to: "action-cal", label: "Schedule" },
    ],
  },
  {
    id: "form-to-crm-automation",
    index: "04",
    title: "Form-to-CRM Automation",
    category: "Data Capture",
    problem:
      "Website form entries have to be manually re-typed into CRM fields, causing typos and stale records.",
    processSummary:
      "Normalizes form fields, deduplicates existing contacts, maps custom properties, and attaches submission notes automatically.",
    benefit:
      "Clean, structured CRM records the moment a visitor hits submit.",
    triggerLabel: "Form Validated",
    nodes: [
      {
        id: "trigger",
        label: "Form Submission",
        role: "trigger",
        toolHint: "REST Endpoint",
        statusText: "Schema verified",
        samplePayload: {
          name: "Samira Patel",
          company: "Kestrel Group",
          service: "Startup Website",
        },
      },
      {
        id: "logic",
        label: "Deduplicate & Map Fields",
        role: "logic",
        toolHint: "Transform Step",
        statusText: "0 duplicates found",
        samplePayload: {
          existingContact: false,
          normalizedPhone: true,
        },
      },
      {
        id: "action-crm",
        label: "Write Contact & Note",
        role: "action",
        toolHint: "CRM REST API",
        statusText: "Record synced",
        samplePayload: {
          contactCreated: true,
          noteAttached: true,
        },
      },
    ],
    edges: [
      { from: "trigger", to: "logic", label: "Normalize" },
      { from: "logic", to: "action-crm", label: "Write" },
    ],
  },
  {
    id: "email-notification-workflows",
    index: "05",
    title: "Email & Notification Workflows",
    category: "Communications",
    problem:
      "Important operational events—new signups, high-value inquiries, or failures—go unnoticed until someone checks a dashboard.",
    processSummary:
      "Routes structured alerts by severity and topic to the right inbox, Slack/Teams channel, or digest.",
    benefit:
      "Teams act on real-time signals without drowning in noisy notifications.",
    triggerLabel: "System Event Fired",
    nodes: [
      {
        id: "trigger",
        label: "Operational Event",
        role: "trigger",
        toolHint: "App Webhook",
        statusText: "Event captured",
        samplePayload: {
          eventType: "proposal.accepted",
          account: "Verve Roasters",
        },
      },
      {
        id: "logic",
        label: "Classify & Format",
        role: "logic",
        toolHint: "Router",
        statusText: "Priority: Immediate",
        samplePayload: {
          tier: "immediate",
          recipients: 2,
        },
      },
      {
        id: "action-notify",
        label: "Dispatch Email & Alert",
        role: "action",
        toolHint: "Resend + Webhook",
        statusText: "Delivered in <1s",
        samplePayload: {
          emailStatus: "sent",
          webhookStatus: 200,
        },
      },
    ],
    edges: [
      { from: "trigger", to: "logic", label: "Classify" },
      { from: "logic", to: "action-notify", label: "Deliver" },
    ],
  },
  {
    id: "data-synchronization",
    index: "06",
    title: "Data Synchronization",
    category: "Operations",
    problem:
      "Customer and order data drifts out of sync across spreadsheets, billing tools, and project boards.",
    processSummary:
      "Runs idempotent two-way or hub-and-spoke syncs whenever a record changes, keeping every system aligned.",
    benefit:
      "One reliable source of truth without manual CSV exports or reconciliation.",
    triggerLabel: "Record Updated",
    nodes: [
      {
        id: "trigger",
        label: "Source Record Changed",
        role: "trigger",
        toolHint: "Webhook / Poll",
        statusText: "Diff detected",
        samplePayload: {
          entity: "ClientAccount",
          changedField: "status",
          newValue: "Active",
        },
      },
      {
        id: "logic",
        label: "Resolve Schema & Hash",
        role: "logic",
        toolHint: "Sync Engine",
        statusText: "Idempotency OK",
        samplePayload: {
          targets: ["Billing", "ProjectBoard"],
          conflict: false,
        },
      },
      {
        id: "action-sync",
        label: "Update Target Systems",
        role: "action",
        toolHint: "REST APIs",
        statusText: "2 targets updated",
        samplePayload: {
          billingUpdated: true,
          boardUpdated: true,
        },
      },
    ],
    edges: [
      { from: "trigger", to: "logic", label: "Diff" },
      { from: "logic", to: "action-sync", label: "Apply" },
    ],
  },
  {
    id: "business-reporting-workflows",
    index: "07",
    title: "Business Reporting Workflows",
    category: "Visibility",
    problem:
      "Leadership spends Monday mornings pulling numbers from four different tools into a manual summary.",
    processSummary:
      "Aggregates weekly leads, bookings, and operational milestones on schedule and delivers a clean digest.",
    benefit:
      "Consistent operational visibility delivered straight to your inbox every week.",
    triggerLabel: "Weekly Schedule",
    nodes: [
      {
        id: "trigger",
        label: "Monday 08:00 Trigger",
        role: "trigger",
        toolHint: "Scheduled Job",
        statusText: "Window: Last 7d",
        samplePayload: {
          period: "weekly",
          timezone: "America/New_York",
        },
      },
      {
        id: "logic",
        label: "Aggregate & Summarize",
        role: "logic",
        toolHint: "Data Aggregator",
        statusText: "3 sources compiled",
        samplePayload: {
          sources: ["WebForms", "CRM", "Calendar"],
          anomalies: 0,
        },
      },
      {
        id: "action-report",
        label: "Send Executive Digest",
        role: "action",
        toolHint: "Email / Slack",
        statusText: "Digest delivered",
        samplePayload: {
          format: "html-summary",
          sentTo: "founders@company.com",
        },
      },
    ],
    edges: [
      { from: "trigger", to: "logic", label: "Fetch" },
      { from: "logic", to: "action-report", label: "Publish" },
    ],
  },
  {
    id: "custom-integrations",
    index: "08",
    title: "Custom Integrations",
    category: "Bespoke Systems",
    problem:
      "Off-the-shelf connectors break down when your business relies on proprietary tools or multi-step rules.",
    processSummary:
      "Designs and deploys custom API bridges, webhook handlers, and validation middleware tailored to your exact stack.",
    benefit:
      "Reliable automation where generic no-code templates hit a wall.",
    triggerLabel: "Custom API Event",
    nodes: [
      {
        id: "trigger",
        label: "External API Webhook",
        role: "trigger",
        toolHint: "Signed Endpoint",
        statusText: "Signature verified",
        samplePayload: {
          provider: "CustomERP",
          event: "order.ready",
        },
      },
      {
        id: "logic",
        label: "Transform & Retry Guard",
        role: "logic",
        toolHint: "TypeScript Middleware",
        statusText: "Payload mapped",
        samplePayload: {
          validated: true,
          retryPolicy: "exponential",
        },
      },
      {
        id: "action-bridge",
        label: "Execute Downstream API",
        role: "action",
        toolHint: "Target Service",
        statusText: "200 OK · Logged",
        samplePayload: {
          synced: true,
          auditId: "tx_9041",
        },
      },
    ],
    edges: [
      { from: "trigger", to: "logic", label: "Verify" },
      { from: "logic", to: "action-bridge", label: "Dispatch" },
    ],
  },
];
