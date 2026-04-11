# Decisions

Non-default architectural and design choices made during development.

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
