# Graph Report - Orbis  (2026-12-13)

## Corpus Check
- 48 files · ~18,838 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 332 nodes · 711 edges · 15 communities (9 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- site.ts
- contact.rs
- UniverseCanvas.tsx
- package.json
- environment
- layout.tsx
- compilerOptions
- Orbis — Creative Digital Agency Platform
- AppConfig
- frontend/README.md
- AGENTS.md
- next.config.ts
- orbis-backend

## God Nodes (most connected - your core abstractions)
1. `react` - 23 edges
2. `usePrefersReducedMotion()` - 21 edges
3. `UniverseCanvas()` - 17 edges
4. `MagneticButton()` - 16 edges
5. `compilerOptions` - 16 edges
6. `submit_contact()` - 15 edges
7. `useUniverseSelector()` - 15 edges
8. `setUniverseState()` - 14 edges
9. `HomePage()` - 13 edges
10. `ApiError` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Customizing Brand, Services & Portfolio` --references--> `OrbisBrandMark()`  [INFERRED]
  README.md → frontend/src/components/layout/Navbar.tsx
- `HomePage()` --calls--> `updateUniverseRealtime()`  [EXTRACTED]
  frontend/src/app/page.tsx → frontend/src/lib/universeStore.ts
- `CustomCursor()` --calls--> `usePrefersReducedMotion()`  [EXTRACTED]
  frontend/src/components/motion/CustomCursor.tsx → frontend/src/components/motion/usePrefersReducedMotion.ts
- `Preloader()` --calls--> `usePrefersReducedMotion()`  [EXTRACTED]
  frontend/src/components/motion/Preloader.tsx → frontend/src/components/motion/usePrefersReducedMotion.ts
- `SmoothScrollProvider()` --calls--> `usePrefersReducedMotion()`  [EXTRACTED]
  frontend/src/components/motion/SmoothScrollProvider.tsx → frontend/src/components/motion/usePrefersReducedMotion.ts

## Import Cycles
- None detected.

## Communities (15 total, 6 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.10
Nodes (51): motion@^15.0.2, HomePage(), SECTION_IDS, UniverseCanvas, WorkDetailPage(), Footer(), getScrolledServerSnapshot(), getScrolledSnapshot() (+43 more)

### Community 1 - "contact.rs"
Cohesion: 0.05
Nodes (23): ApiError, Internal, RateLimited, ServiceUnavailable, Validation, ErrorBody, main(), shutdown_signal() (+15 more)

### Community 2 - "UniverseCanvas.tsx"
Cohesion: 0.09
Nodes (43): CameraRig(), CHAPTER_Y, CHAPTER_Z, sampleChapterTrack(), mulberry32(), ParticleField(), ParticleFieldProps, PortfolioWorlds3D() (+35 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (41): eslintConfig, dependencies, gsap@^3.15.1, lenis@^1.3.30, lucide-react@^1.91.0, next@16.5.1, react@19.3.1, react-dom@19.3.1 (+33 more)

### Community 4 - "environment"
Cohesion: 0.06
Nodes (33): build, container_name, depends_on, environment, ports, context, dockerfile, postgres (+25 more)

### Community 5 - "layout.tsx"
Cohesion: 0.18
Nodes (13): jakarta, jetbrainsMono, metadata, RootLayout(), syne, CustomCursor(), subscribeFinePointer(), emptySubscribe() (+5 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "Orbis — Creative Digital Agency Platform"
Cohesion: 0.18
Nodes (10): API Endpoints, Architecture, Backend (`backend/.env` or `docker-compose.yml`), Customizing Brand, Services & Portfolio, Database & Backend Startup (Docker Compose), Deployment, Environment Variables, Frontend Development & Build (+2 more)

### Community 9 - "frontend/README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **5 isolated node(s):** `orbis-backend`, `Validation`, `RateLimited`, `ServiceUnavailable`, `Internal`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 114 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `UniverseCanvas.tsx` to `site.ts`, `package.json`, `layout.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `UniverseCanvas()` (e.g. with `checkWebGLAvailable()` and `emptySubscribe()`) actually correct?**
  _`UniverseCanvas()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `orbis-backend`, `Validation`, `RateLimited` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `site.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09606625258799172 - nodes in this community are weakly interconnected._
- **Why does `next` connect `site.ts` to `package.json`, `next.config.ts`, `robots.ts`, `layout.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `contact.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.0504828797190518 - nodes in this community are weakly interconnected._
- **Why does `OrbisBrandMark()` connect `site.ts` to `Orbis — Creative Digital Agency Platform`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._