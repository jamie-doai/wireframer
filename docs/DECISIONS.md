# Decisions

Non-default architectural and design choices made during development.

## 2026-04-11 — Tailwind: Hard-Locked Palette

**Choice:** Build-time Tailwind config that removes all color classes except grays (0–900). Off-palette colors are impossible to write.

**Why:** Prototypes drift from wireframe fidelity when colors leak in. Hard-locking prevents developer drift and client misalignment (e.g., "Can we make the button red?" is technically infeasible, keeping the conversation on structure, not aesthetics).

**Alternatives considered:**
- Linting rules in `.cursor/rules/`: slower feedback loop, human error
- Runtime validation: too late, artifact already in DOM
- Convention/trust: doesn't scale across teams or with time pressure

## 2026-04-11 — Images: Picsum Photos, Not AI Generation

**Choice:** `https://picsum.photos/seed/{seed}/{width}/{height}` for placeholder images

**Why:** Picsum is deterministic (same seed = same image), fast, and requires no API key or rate-limit negotiation. AI-generated images (DALL-E, Midjourney) create false photorealism that client stakeholders mistake for final design.

**Alternatives considered:**
- Solid color placeholders: less contextual, harder to test layout with image variability
- AI generation: false photorealism confuses deliverables, adds latency, requires key management
- Local image files: doesn't scale, increases repo size, limits seed diversity

## 2026-04-11 — No Runtime Variant Swapping

**Status: Superseded** by [2026-04-12 — Runtime Variant Swapping: Click Menu + Edit Mode Toggle](#2026-04-12--runtime-variant-swapping-click-menu--edit-mode-toggle). Kept for reasoning context.

**Choice:** Variants are scaffolded at build time via skills. No UI toggle to swap navs, layouts, or cards in the running prototype.

**Why:** Runtime swapping adds complexity (state, URL params, local storage) and client confusion (which variant is "active" or "saved"?). The flow and screens ARE the design; switching them re-designs the experience mid-presentation. Skills handle the scaffolding cleanly.

**Alternatives considered:**
- Dev panel dropdown to swap variants: misleads clients, complicates state
- URL search params: no persistence, requires explaining to non-technical stakeholders
- localStorage: breaks on device/browser switch, encourages "tweaking" instead of committing to a flow

## 2026-04-11 — Flow Progress Style: Step Dots

**Choice:** Step dots with labels fixed at screen bottom

**Why:** Compact, scannable, fits 3–8 steps without scrolling or horizontal overflow

**Alternatives considered:**
- Progress bar: no step labels, less context
- Breadcrumb: too much horizontal space at 6+ steps, poor mobile fit

## 2026-04-11 — Modal Backdrop: Opacity Style

**Choice:** `bg-gray-800 bg-opacity-50` for modal overlays

**Why:** Functional UI component (modal), not a style choice; opacity required for visibility distinction

**Alternatives considered:**
- No backdrop: reduces contrast, harder to dismiss
- Solid color: reduces readability of content behind modal

## 2026-04-11 — Splash Screen: 1.5-second fade to flow selector

**Status: Superseded** by [2026-04-12 — Homepage Entry: Direct to Flow List](#2026-04-12--homepage-entry-direct-to-flow-list). Kept for reasoning context.

**Choice:** Full-screen prototype name display for 1.5s on homepage load, then fade to flow selector

**Why:** Frames the presentation: clients see the prototype identity before navigating flows. 1.5s is long enough to register, short enough to not feel slow. No fade animation needed — simple timeout swap is clean and matches lo-fi aesthetic.

**Alternatives considered:**
- Skip splash entirely: loses framing moment
- Longer splash (3s+): feels slow, client impatience
- CSS fade animation: adds complexity, transition classes conflict with wireframe minimalism

## 2026-04-11 — Arrow Keys: Flow Navigation

**Choice:** Left/right arrow keys step through active flow (same as clicking progress dots)

**Why:** Presenter control. Arrows are familiar presentation mode navigation (PowerPoint, Keynote). Keeps hands on keyboard, faster than clicking. No modifier keys needed — simple, discoverable in hotkey panel.

**Alternatives considered:**
- WASD keys: less familiar for presentations
- Page Up/Down: conflicts with browser scroll, less intuitive
- No keyboard navigation: forces mouse use, slower demos

## 2026-04-11 — Project Subfolder Structure (Option B)

**Per-project component variants: ✅ Implemented (2026-04-12)**
Registry now scans `src/components/projects/{slug}/{category}/` alongside the global `src/components/variants/`. Any file with a valid `meta` export auto-registers. Named distinctly from global variants (e.g. `TaskTableA`) to avoid collision.

**Full project subfolder structure (flows, data, pages): ✅ Implemented (2026-04-12)**
Prototype content now lives in `src/projects/{slug}/flows/`, `src/projects/{slug}/data/`, and `src/projects/{slug}/pages/`. `prototype.ts` now includes `activeProject`, the router imports project pages directly, and `PrototypeContext` reads project-scoped flows. This keeps framework-level files separate from client/sample prototypes.

**Implemented structure:**
```
src/projects/
  {client-slug}/
    prototype.ts
    flows/
      {flow-id}.json
    data/
      {slug}.json
    pages/
      {Name}Page.tsx
```

**What changed:**
- `prototype.ts` gained an `activeProject` pointer
- `PrototypeContext` now reads project-scoped flows
- `router.tsx` imports project pages directly from `src/projects/{slug}/pages/`
- Skill files and docs now reference the project-scoped file locations

**Alternatives considered:**
- Option A (flat namespace by flow ID): works today, sufficient for 1–3 flows on one project
- Separate git branches per client: clean isolation but no shared registry, diverging framework versions

## 2026-04-12 — Mobile-First as Planning Default

**Choice:** All new-prototype planning defaults to mobile-first unless the user explicitly states otherwise at the start of the session.

**Why:** Most SaaS products are accessed on mobile first. Designing desktop-first produces layouts that degrade on smaller screens. Starting with mobile constraints (single column, bottom nav, compact components) and layering desktop enhancements is a more robust pattern.

**How this applies:**
- Nav suggestions lead with NavD (hamburger) or NavE (bottom tab) before offering top-bar desktop options
- Layout suggestions lead with LayoutFull or LayoutMobile over LayoutDashboard or LayoutTwoColumn
- Multi-column and sidebar layouts are flagged as "desktop-focused" when presented
- The planning question "Mobile-first or desktop-first?" is asked in Phase 1 before any screen design begins

**Alternatives considered:**
- Desktop-first with mobile audit at end: produces component choices that don't translate cleanly to mobile
- No default (ask each time): adds friction for the common case

## 2026-04-12 — Task Management Prototype: NavB + LayoutDashboard

**Choice:** First full end-to-end prototype test scaffolded Task Management App using NavB (top nav with centered links and user avatar) and LayoutDashboard (top nav + left sidebar + main).

**Why:** Testing the complete new-prototype workflow (8-question input sequence → scaffold data, flows, pages, routes). Chose LayoutDashboard to verify sidebar integration; chose NavB to test multi-variant support. This validates the skill-driven scaffolding without needing a real client project.

**Alternatives considered:**
- Simple one-page test: wouldn't exercise full workflow or multi-flow setup
- Existing example/demo flows: doesn't test new data/flow creation

---

## 2026-04-12 — Runtime Variant Swapping: Click Menu + Edit Mode Toggle

**Choice:** Allow runtime swapping for currently wired variant slots via a click-to-open menu. Editable components are hidden by default; enabled via the workspace "Edit mode" toggle. When edit mode is ON, editable components show a subtle background (bg-gray-100) + border (border-gray-400) + pen icon (✎). Hovering darkens the border/background (bg-gray-200, border-gray-800). Clicking opens a dropdown menu with variant options. Changes tracked in `VariantContext`, exportable as JSON.

**Why:** Prototyping requires fast A/B decisions. Rebuilding on each choice breaks flow. Runtime swapping keeps the session continuity while letting presenters test alternatives. Click-to-open menu avoids accidental swaps from hover. Visual indicators (background + border + icon) make editable components obvious without text labels. Edit mode toggle lets users flip between "watch" (present) and "experiment" (design) modes. Menu appears on demand, not permanently overlaid.

**Constraints:**
- Layout swapping NOT supported — layouts wrap children and would require full page restructure.
- Section-level swapping is deferred until the system supports per-slot identity instead of one active variant per category.
- Variant component prop compatibility: all variants in a category must accept the same prop union (or have defaults). NavB/C require `username`; it's added to data and always passed.
- Session-only state: variants reset on page reload (no localStorage persistence). This is intentional — discourages "tweaking" without committing to a flow state.

**Alternatives considered:**
- Workspace config tab dropdown to swap: decouples UI from the thing being changed, less intuitive
- URL search params: no persistence, difficult to explain to non-technical stakeholders
- Layout swapping support: would require replacing `<LayoutFull>` itself with `<VariantSlot>`, breaking the page composition model and introducing state complexity around which layout wraps what

## 2026-04-12 — Homepage Entry: Direct to Flow List

**Choice:** Remove the splash requirement and load directly into the homepage flow list.

**Why:** Faster entry is more useful than framing. The homepage already acts as the selection surface, so an intro screen slows the common path without adding enough value.

**Alternatives considered:**
- Keep the 1.5-second splash: adds friction before every review session
- Make splash optional via config: extra branching for little payoff

## 2026-04-13 — Presentation Workspace Unification

**Choice:** Use one shared workspace for Notes, Flow, and Config, and remove the separate Dev panel entrypoint.

**Why:** The old Dev panel duplicated presentation controls and split the user mental model across multiple overlays. A single workspace keeps the control surface consistent while still preserving read-only presentation content and variant-only edit mode.

**Alternatives considered:**
- Keep Dev panel as an advanced panel: duplicate entrypoints and stale hotkeys
- Keep separate notes/flow panels: fragmented UX and more overlay state
