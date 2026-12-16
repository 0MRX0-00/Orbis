# Graph Report - Orbis  (2026-12-16)

## Corpus Check
- 47 files · ~21,304 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: .example 1, (none) 1)

## Summary
- 260 nodes · 602 edges · 12 communities (11 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f6bdb6aa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- Button.tsx
- react
- WorkCatalog.tsx
- compilerOptions
- contact.ts
- WorkflowVisualizer.tsx
- eslint.config.mjs
- ORBiS Brand Guidelines
- ORBiS — Web Design & Business Automation Studio
- postcss.config.mjs
- next

## God Nodes (most connected - your core abstractions)
1. `react` - 34 edges
2. `Button()` - 29 edges
3. `Reveal()` - 27 edges
4. `Badge()` - 21 edges
5. `next` - 21 edges
6. `lucide-react` - 20 edges
7. `SectionHeader()` - 17 edges
8. `compilerOptions` - 16 edges
9. `ProjectVisualPreview()` - 11 edges
10. `HomePage()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `ContactPage()` --calls--> `ContactForm()`  [EXTRACTED]
  src/app/contact/page.tsx → src/components/contact/ContactForm.tsx
- `ContactForm()` --calls--> `Button()`  [EXTRACTED]
  src/components/contact/ContactForm.tsx → src/components/ui/Button.tsx
- `handleSubmit()` --calls--> `validateContactInput()`  [EXTRACTED]
  src/components/contact/ContactForm.tsx → src/lib/contact.ts
- `PrivacyPage()` --calls--> `Badge()`  [EXTRACTED]
  src/app/privacy/page.tsx → src/components/ui/Badge.tsx
- `NotFound()` --calls--> `Button()`  [EXTRACTED]
  src/app/not-found.tsx → src/components/ui/Button.tsx

## Import Cycles
- None detected.

## Communities (12 total, 1 thin omitted)

### Community 1 - "package.json"
Cohesion: 0.07
Nodes (33): dependencies, framer-motion@^12.0.0, lucide-react@^0.475.0, next@^15.2.0, react@^19.0.0, react-dom@^19.0.0, devDependencies, eslint@^9.0.0 (+25 more)

### Community 2 - "Button.tsx"
Cohesion: 0.22
Nodes (8): BaseButtonProps, ButtonProps, ButtonSize, ButtonVariant, LinkButtonProps, NativeButtonProps, SIZE_CLASSES, VARIANT_CLASSES

### Community 3 - "react"
Cohesion: 0.12
Nodes (34): react, BELIEFS, metadata, HomePage(), metadata, BrandIntroSection(), CapabilitiesSplitSection(), ClosingCtaSection() (+26 more)

### Community 4 - "WorkCatalog.tsx"
Cohesion: 0.13
Nodes (21): generateMetadata(), WorkDetailPage(), WorkDetailPageProps, BookingDeskPreview(), InboundLeadPreview(), KestrelPreview(), OpsPulsePreview(), ProjectVisualPreview() (+13 more)

### Community 5 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 6 - "contact.ts"
Cohesion: 0.11
Nodes (21): getClientIp(), ipRequestLog, isRateLimited(), POST(), ContactPage(), ContactForm(), handleSubmit(), FormStatus (+13 more)

### Community 7 - "WorkflowVisualizer.tsx"
Cohesion: 0.12
Nodes (27): AboutPage(), PrivacyPage(), metadata, ServicesPage(), metadata, WorkPage(), WebDesignShowcase(), BezierEdgeSpec (+19 more)

### Community 8 - "eslint.config.mjs"
Cohesion: 0.25
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 9 - "ORBiS Brand Guidelines"
Cohesion: 0.25
Nodes (7): 1. Color Palette, 2. Typography, 3. Clearspace & Minimum Sizing, 4. Layout Spacing & Hairlines, 5. Button Hierarchy, 6. Usage Rules, ORBiS Brand Guidelines

### Community 10 - "ORBiS — Web Design & Business Automation Studio"
Cohesion: 0.50
Nodes (3): Getting Started, ORBiS — Web Design & Business Automation Studio, Stack

### Community 12 - "next"
Cohesion: 0.09
Nodes (29): nextConfig, framer-motion, lucide-react, next, metadata, dmSans, ibmPlexMono, instrumentSerif (+21 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `Button.tsx`, `WorkCatalog.tsx`, `contact.ts`, `WorkflowVisualizer.tsx`, `next`?**
  _High betweenness centrality (0.192) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0748663101604278 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `package.json`, `Button.tsx`, `react`, `WorkCatalog.tsx`, `contact.ts`, `WorkflowVisualizer.tsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `package.json`, `react`, `WorkCatalog.tsx`, `contact.ts`, `WorkflowVisualizer.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `WorkCatalog.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1339031339031339 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._