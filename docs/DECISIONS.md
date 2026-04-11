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

## 2026-04-11 — Future: Project Subfolder Structure (Option B)

**Choice:** Not yet implemented. Noted here for reference.

**Proposed structure:**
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

**Why this would be needed:** When running 3+ flows for the same client, or multiple concurrent client projects, the flat `src/flows/`, `src/data/`, `src/pages/` structure has no grouping or isolation. Subfolders would give each prototype its own namespace.

**What needs to change to implement it:**
- `prototype.ts` gains an `activeProject` pointer
- `PrototypeContext` globs from `src/projects/{activeProject}/flows/` instead of `src/flows/`
- `registry.ts` stays unchanged (variants are shared across all projects)
- `router.tsx` continues to be the single route table — page imports change path only
- The skill files (SKILL-new-prototype.md etc.) need updated file location instructions

**When to implement:** When a second concurrent client project is added, or when flow count per project exceeds ~4 and flat naming becomes confusing.

**Alternatives considered:**
- Option A (flat namespace by flow ID): works today, zero cost, sufficient for 1–3 flows on one project
- Separate git branches per client: clean isolation but no shared registry, diverging framework versions

## 2026-04-12 — Runtime Variant Swapping: Click Menu + Edit Mode Toggle

**Choice:** Allow nav and section-level variant swapping (NavA ↔ NavB ↔ NavC) via a click-to-open menu. Editable components are hidden by default; enabled via "Edit mode" toggle in DevPanel. When edit mode is ON, editable components show a subtle background (bg-gray-100) + border (border-gray-400) + pen icon (✎). Hovering darkens the border/background (bg-gray-200, border-gray-800). Clicking opens a dropdown menu with variant options. Changes tracked in `VariantContext`, exportable as JSON.

**Why:** Prototyping requires fast A/B decisions. Rebuilding on each choice breaks flow. Runtime swapping keeps the session continuity while letting presenters test alternatives. Click-to-open menu avoids accidental swaps from hover. Visual indicators (background + border + icon) make editable components obvious without text labels. Edit mode toggle lets users flip between "watch" (present) and "experiment" (design) modes. Menu appears on demand, not permanently overlaid.

**Constraints:**
- Layout swapping NOT supported — layouts wrap children and would require full page restructure. Design/prototyping decisions stay within nav/section variants.
- Variant component prop compatibility: all variants in a category must accept the same prop union (or have defaults). NavB/C require `username`; it's added to data and always passed.
- Session-only state: variants reset on page reload (no localStorage persistence). This is intentional — discourages "tweaking" without committing to a flow state.

**Alternatives considered:**
- DevPanel dropdown to swap: decouples UI from the thing being changed, less intuitive
- URL search params: no persistence, difficult to explain to non-technical stakeholders
- Layout swapping support: would require replacing `<LayoutFull>` itself with `<VariantSlot>`, breaking the page composition model and introducing state complexity around which layout wraps what
