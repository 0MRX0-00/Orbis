# ORBiS Brand Guidelines

**Selected Mark:** Concept 1 — *The Eccentric Aperture*  
Two offset precision-cut arcs framing a solid `#D94826` orbital dot, paired with the `ORBiS` wordmark (`DM Sans` SemiBold + `Instrument Serif` Italic `i`).

---

## 1. Color Palette

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4F1EA` | Primary light canvas (warm architectural paper) |
| `--bg-surface` | `#EAE5DA` | Secondary cards, subtle surface elevation |
| `--bg-elevated` | `#FFFFFF` | Elevated cards, inputs, modals |
| `--ink-primary` | `#111110` | Primary ink, dark sections (Obsidian) |
| `--bg-dark-surface` | `#1A1A18` | Elevated dark surfaces on Obsidian |
| `--ink-muted` | `#5C5A54` | Secondary copy on light backgrounds |
| `--ink-dark-muted` | `#A39F96` | Secondary copy on dark backgrounds |
| `--accent-vermilion` | `#D94826` | Orbital dot, primary hover states, highlights |
| `--accent-vermilion-text` | `#B8381B` | Accessible vermilion text on light backgrounds |
| `--accent-pine` | `#1F5C4A` | Status / positive system indicators |
| `--border-light` | `rgba(17, 17, 16, 0.14)` | 1px hairlines on light surfaces |
| `--border-dark` | `rgba(244, 241, 234, 0.14)` | 1px hairlines on dark surfaces |

---

## 2. Typography

- **Primary Sans (`--font-dm-sans`):** `DM Sans` (400, 500, 600, 700) — UI, body copy, headings, and the `ORB` + `S` characters of the wordmark (`tracking-[-0.03em]`).
- **Editorial Serif (`--font-instrument-serif`):** `Instrument Serif` (400 normal & italic) — Editorial display accents and the italic `i` in `ORBiS`.
- **Technical Mono (`--font-ibm-plex-mono`):** `IBM Plex Mono` (400, 500) — Eyebrows, index numbers (`01`, `02`), metadata, and stacked lockup descriptor (`WEB DESIGN · AUTOMATION`).

---

## 3. Clearspace & Minimum Sizing

- **Clearspace:** Maintain a minimum clearspace equal to **0.5× the symbol height** (`18px` at `36px` base) on all four sides of the lockup.
- **Minimum Sizes:**
  - Horizontal primary lockup: minimum width `110px` (digital).
  - Symbol-only mark: minimum `20px × 20px` (`favicon.svg` uses `32×32` on an Obsidian rounded square for high contrast).

---

## 4. Layout Spacing & Hairlines

- **Container:** Max width `max-w-7xl` (`80rem`), horizontal padding `px-5 sm:px-8 lg:px-12`.
- **Section Rhythm:** Generous editorial vertical spacing (`py-20 lg:py-28`) separated by `1px` architectural hairlines (`--border-light` / `--border-dark`).
- **Motion:** Subtle, non-blocking transitions (`~0.22s`, ease `[0.22, 1, 0.36, 1]`) wrapped in `<MotionConfig reducedMotion="user">`.

---

## 5. Button Hierarchy

1. **Primary (`variant="primary"`):** Solid Obsidian pill (`#111110` fill, `#F4F1EA` text) transitioning to Vermilion (`#D94826`, `#FFFFFF` text) on hover. Reserved for primary conversion CTAs (`Start a Project`).
2. **Secondary (`variant="secondary"`):** Transparent with `1px` hairline (`--border-light`), darkening to `#111110` border and `--bg-surface` fill on hover.
3. **Ghost (`variant="ghost"`):** Borderless inline text action with vermilion underline hover.

---

## 6. Usage Rules

- **Do:** Use `orbis-logo-primary-dark.svg` on `--bg-canvas` / `#FFFFFF`, and `orbis-logo-primary-light.svg` on `#111110` / `#1A1A18`.
- **Do:** Preserve the Vermilion (`#D94826`) orbital dot in all color lockups; use `orbis-symbol-mono.svg` (`currentColor`) only for single-ink contexts.
- **Don't:** Rotate, stretch, outline, add drop shadows, or recolor the orbital dot to non-brand hues.
- **Don't:** Place the dark wordmark on low-contrast mid-tones or busy photography without an Obsidian or Canvas backing.
