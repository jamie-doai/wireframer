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
