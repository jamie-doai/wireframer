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

## 2026-04-13 — Detailed Planning for Next Action Items

### 14.1 Runtime Variant Swapping (Edit Mode)

**Objective:** Enable runtime swapping of variants in edit mode.

**Tasks:**
- Implement a click-to-swap menu for nav and section variants.
  - **Details:**
    - Create a dropdown or context menu that allows users to select different variants at runtime.
    - Ensure the menu is accessible and user-friendly.
- Ensure layout swapping is not supported initially.
  - **Details:**
    - Focus on swapping components within the same layout category (e.g., nav, section).
    - Document any limitations in `docs/DECISIONS.md`.
- Update the PrototypeContext to handle variant changes dynamically.
  - **Details:**
    - Modify the context to store and update active variants.
    - Ensure state management is efficient and responsive.
- Add unit tests for variant swapping functionality.
  - **Details:**
    - Write tests to verify that variants can be swapped correctly.
    - Include edge cases such as invalid swaps or unsupported layouts.

### 14.2 Mobile-First Planning

**Objective:** Default planning to mobile-first unless explicitly stated otherwise.

**Tasks:**
- Modify SKILL-new-prototype to confirm mobile-first vs desktop-first at Phase 1.
  - **Details:**
    - Add a question in Phase 1 to ask the user if they want to start with mobile-first or desktop-first design.
    - Ensure the default is mobile-first unless explicitly confirmed otherwise.
- Update default nav suggestions to lead with NavD (hamburger drawer) or NavE (bottom tab bar).
  - **Details:**
    - Modify the SKILL-new-prototype to suggest NavD and NavE first in Phase 2.
    - Document any changes in `docs/DECISIONS.md`.
- Ensure layout suggestions prioritize LayoutFull or LayoutMobile over LayoutDashboard or multi-column layouts.
  - **Details:**
    - Update the SKILL-new-prototype to recommend LayoutFull and LayoutMobile before other layouts.
    - Document any changes in `docs/DECISIONS.md`.
- Document the mobile-first/desktop-first choice in Phase 1 of SKILL-new-prototype.
  - **Details:**
    - Add a step in Phase 1 to document the user's choice.
    - Ensure this is captured in the generated documentation.

### 14.3 Expanded Variant Library (35 Variants)

**Objective:** Expand the variant library to include 35 variants.

**Tasks:**
- Identify and design additional form control variants (TextInput, Checkbox, Radio, Select, Toggle).
  - **Details:**
    - Design new components that adhere to the locked palette and wireframe aesthetic.
    - Ensure each component is reusable and follows existing patterns.
- Create new component files for each variant with appropriate `meta` exports.
  - **Details:**
    - Follow the naming conventions and structure of existing variants.
    - Include `meta` exports for auto-registration in the registry system.
- Update the registry system to auto-register new variants.
  - **Details:**
    - Ensure the Vite-time script correctly identifies and registers new components.
    - Test with a few new components to verify functionality.
- Add documentation for each new variant in `docs/COMPONENTS.md`.
  - **Details:**
    - Include descriptions, props, and usage examples for each new component.
    - Update the table of contents and any relevant sections.

### 14.4 Per-Project Component Registry

**Objective:** Implement a per-project component registry.

**Tasks:**
- Create a directory structure for per-project components (`src/components/projects/{slug}/{category}/`).
  - **Details:**
    - Define the folder structure to support project-specific variants.
    - Ensure consistency with existing global variant locations.
- Ensure auto-registration of project-specific variants alongside global ones.
  - **Details:**
    - Modify the Vite-time script to include project-specific components in the registry.
    - Test with a few projects to verify functionality.
- Update the PrototypeContext to handle both global and project-specific components.
  - **Details:**
    - Ensure the context can dynamically load and manage both types of components.
    - Document any changes in `docs/DECISIONS.md`.
- Document naming conventions to avoid collisions (e.g., `TaskTableA`).
  - **Details:**
    - Add guidelines for naming project-specific variants to prevent conflicts with global ones.
    - Update `docs/COMPONENTS.md` with these guidelines.

### 14.5 OutOfScope Wrapper

**Objective:** Implement an OutOfScope wrapper for deferred or secondary content.

**Tasks:**
- Create a new component file for the OutOfScope wrapper with appropriate styling.
  - **Details:**
    - Design the wrapper to have a dashed border and label badge.
    - Ensure it adheres to the locked palette and wireframe aesthetic.
- Update existing components to use the OutOfScope wrapper where applicable.
  - **Details:**
    - Identify sections or components that should be wrapped as out-of-scope.
    - Modify these components to include the OutOfScope wrapper.
- Document usage and examples in `docs/COMPONENTS.md`.
  - **Details:**
    - Include descriptions, props, and usage examples for the OutOfScope wrapper.
    - Update the table of contents and any relevant sections.

### 14.6 SKILL-new-prototype Rewrite

**Objective:** Rewrite the SKILL-new-prototype skill for improved usability.

**Tasks:**
- Refactor the skill into a more modular structure.
  - **Details:**
    - Break down the skill into smaller, reusable functions or modules.
    - Ensure each module has a clear purpose and is well-documented.
- Improve conversational flow to handle user inputs more gracefully.
  - **Details:**
    - Enhance the dialogue to better understand and respond to user inputs.
    - Include error handling for invalid inputs.
- Add support for photo/sketch analysis and automatic screen extraction.
  - **Details:**
    - Integrate image analysis tools to extract screens from photos or sketches.
    - Document any dependencies or integrations in `docs/DECISIONS.md`.
- Update documentation in `SKILL-new-prototype.md`.
  - **Details:**
    - Include updated instructions and examples for using the skill.
    - Ensure all changes are reflected in the documentation.

### 14.7 Hosting for Client Review

**Objective:** Document hosting options for client review.

**Tasks:**
- Research and document Vercel preview deployment.
  - **Details:**
    - Explore Vercel's preview features and document how to set them up.
    - Include step-by-step instructions in `docs/DECISIONS.md`.
- Explore ngrok for local development previews.
  - **Details:**
    - Investigate ngrok's capabilities and document how to use it for local previews.
    - Include step-by-step instructions in `docs/DECISIONS.md`.
- Add hosting instructions to the PRD.
  - **Details:**
    - Summarize the options and provide links to detailed documentation.
    - Ensure clarity and ease of understanding.
- Update `WARNINGS.md` with a checklist item for hosting setup.
  - **Details:**
    - Add a new entry in `WARNINGS.md` to remind users to set up hosting before client reviews.
    - Include any relevant warnings or notes.

### 14.8 Additional Form Control Variants

**Objective:** Implement additional form control variants.

**Tasks:**
- Design and create new form control components (TextInput, Checkbox, Radio, Select, Toggle).
  - **Details:**
    - Design each component to adhere to the locked palette and wireframe aesthetic.
    - Ensure they are reusable and follow existing patterns.
- Ensure each component adheres to the locked palette and wireframe aesthetic.
  - **Details:**
    - Verify that all components use only allowed colors and styles.
    - Document any deviations or exceptions in `docs/DECISIONS.md`.
- Update the registry system to include new form controls.
  - **Details:**
    - Ensure the Vite-time script correctly identifies and registers new components.
    - Test with a few new components to verify functionality.
- Add documentation for each new variant in `docs/COMPONENTS.md`.
  - **Details:**
    - Include descriptions, props, and usage examples for each new component.
    - Update the table of contents and any relevant sections.

### 14.9 Full Project Subfolder Structure

**Objective:** Implement a full project subfolder structure.

**Tasks:**
- Define and document the folder structure for flows, data, and pages per project.
  - **Details:**
    - Design a consistent folder structure that supports multiple projects.
    - Document the structure in `docs/STRUCTURE.md`.
- Update SKILL-new-prototype to scaffold projects with the new structure.
  - **Details:**
    - Modify the skill to create the new folder structure when scaffolding projects.
    - Test with a few projects to verify functionality.
- Ensure existing projects can be migrated to the new structure.
  - **Details:**
    - Provide migration instructions or scripts if necessary.
    - Document any changes in `docs/DECISIONS.md`.
- Add documentation in `docs/STRUCTURE.md`.
  - **Details:**
    - Include detailed descriptions and examples of the new folder structure.
    - Ensure clarity and ease of understanding.

## 2026-04-13 — Plan for Additional Features

### 15.1 Runtime Variant Swapping (Edit Mode)

**Objective:** Enable runtime swapping of variants in edit mode.

**Tasks:**
- Implement a click-to-swap menu for nav and section variants.
  - **Details:**
    - Create a dropdown or context menu that allows users to select different variants at runtime.
    - Ensure the menu is accessible and user-friendly.
- Ensure layout swapping is not supported initially.
  - **Details:**
    - Focus on swapping components within the same layout category (e.g., nav, section).
    - Document any limitations in `docs/DECISIONS.md`.
- Update the PrototypeContext to handle variant changes dynamically.
  - **Details:**
    - Modify the context to store and update active variants.
    - Ensure state management is efficient and responsive.
- Add unit tests for variant swapping functionality.
  - **Details:**
    - Write tests to verify that variants can be swapped correctly.
    - Include edge cases such as invalid swaps or unsupported layouts.

### 15.2 Mobile-First Planning

**Objective:** Default planning to mobile-first unless explicitly stated otherwise.

**Tasks:**
- Modify SKILL-new-prototype to confirm mobile-first vs desktop-first at Phase 1.
  - **Details:**
    - Add a question in Phase 1 to ask the user if they want to start with mobile-first or desktop-first design.
    - Ensure the default is mobile-first unless explicitly confirmed otherwise.
- Update default nav suggestions to lead with NavD (hamburger drawer) or NavE (bottom tab bar).
  - **Details:**
    - Modify the SKILL-new-prototype to suggest NavD and NavE first in Phase 2.
    - Document any changes in `docs/DECISIONS.md`.
- Ensure layout suggestions prioritize LayoutFull or LayoutMobile over LayoutDashboard or multi-column layouts.
  - **Details:**
    - Update the SKILL-new-prototype to recommend LayoutFull and LayoutMobile before other layouts.
    - Document any changes in `docs/DECISIONS.md`.
- Document the mobile-first/desktop-first choice in Phase 1 of SKILL-new-prototype.
  - **Details:**
    - Add a step in Phase 1 to document the user's choice.
    - Ensure this is captured in the generated documentation.

### 15.3 Expanded Variant Library (35 Variants)

**Objective:** Expand the variant library to include 35 variants.

**Tasks:**
- Identify and design additional form control variants (TextInput, Checkbox, Radio, Select, Toggle).
  - **Details:**
    - Design new components that adhere to the locked palette and wireframe aesthetic.
    - Ensure each component is reusable and follows existing patterns.
- Create new component files for each variant with appropriate `meta` exports.
  - **Details:**
    - Follow the naming conventions and structure of existing variants.
    - Include `meta` exports for auto-registration in the registry system.
- Update the registry system to auto-register new variants.
  - **Details:**
    - Ensure the Vite-time script correctly identifies and registers new components.
    - Test with a few new components to verify functionality.
- Add documentation for each new variant in `docs/COMPONENTS.md`.
  - **Details:**
    - Include descriptions, props, and usage examples for each new component.
    - Update the table of contents and any relevant sections.

### 15.4 Per-Project Component Registry

**Objective:** Implement a per-project component registry.

**Tasks:**
- Create a directory structure for per-project components (`src/components/projects/{slug}/{category}/`).
  - **Details:**
    - Define the folder structure to support project-specific variants.
    - Ensure consistency with existing global variant locations.
- Ensure auto-registration of project-specific variants alongside global ones.
  - **Details:**
    - Modify the Vite-time script to include project-specific components in the registry.
    - Test with a few projects to verify functionality.
- Update the PrototypeContext to handle both global and project-specific components.
  - **Details:**
    - Ensure the context can dynamically load and manage both types of components.
    - Document any changes in `docs/DECISIONS.md`.
- Document naming conventions to avoid collisions (e.g., `TaskTableA`).
  - **Details:**
    - Add guidelines for naming project-specific variants to prevent conflicts with global ones.
    - Update `docs/COMPONENTS.md` with these guidelines.

### 15.5 OutOfScope Wrapper

**Objective:** Implement an OutOfScope wrapper for deferred or secondary content.

**Tasks:**
- Create a new component file for the OutOfScope wrapper with appropriate styling.
  - **Details:**
    - Design the wrapper to have a dashed border and label badge.
    - Ensure it adheres to the locked palette and wireframe aesthetic.
- Update existing components to use the OutOfScope wrapper where applicable.
  - **Details:**
    - Identify sections or components that should be wrapped as out-of-scope.
    - Modify these components to include the OutOfScope wrapper.
- Document usage and examples in `docs/COMPONENTS.md`.
  - **Details:**
    - Include descriptions, props, and usage examples for the OutOfScope wrapper.
    - Update the table of contents and any relevant sections.

### 15.6 SKILL-new-prototype Rewrite

**Objective:** Rewrite the SKILL-new-prototype skill for improved usability.

**Tasks:**
- Refactor the skill into a more modular structure.
  - **Details:**
    - Break down the skill into smaller, reusable functions or modules.
    - Ensure each module has a clear purpose and is well-documented.
- Improve conversational flow to handle user inputs more gracefully.
  - **Details:**
    - Enhance the dialogue to better understand and respond to user inputs.
    - Include error handling for invalid inputs.
- Add support for photo/sketch analysis and automatic screen extraction.
  - **Details:**
    - Integrate image analysis tools to extract screens from photos or sketches.
    - Document any dependencies or integrations in `docs/DECISIONS.md`.
- Update documentation in `SKILL-new-prototype.md`.
  - **Details:**
    - Include updated instructions and examples for using the skill.
    - Ensure all changes are reflected in the documentation.

### 15.7 Hosting for Client Review

**Objective:** Document hosting options for client review.

**Tasks:**
- Research and document Vercel preview deployment.
  - **Details:**
    - Explore Vercel's preview features and document how to set them up.
    - Include step-by-step instructions in `docs/DECISIONS.md`.
- Explore ngrok for local development previews.
  - **Details:**
    - Investigate ngrok's capabilities and document how to use it for local previews.
    - Include step-by-step instructions in `docs/DECISIONS.md`.
- Add hosting instructions to the PRD.
  - **Details:**
    - Summarize the options and provide links to detailed documentation.
    - Ensure clarity and ease of understanding.
- Update `WARNINGS.md` with a checklist item for hosting setup.
  - **Details:**
    - Add a new entry in `WARNINGS.md` to remind users to set up hosting before client reviews.
    - Include any relevant warnings or notes.

### 15.8 Additional Form Control Variants

**Objective:** Implement additional form control variants.

**Tasks:**
- Design and create new form control components (TextInput, Checkbox, Radio, Select, Toggle).
  - **Details:**
    - Design each component to adhere to the locked palette and wireframe aesthetic.
    - Ensure they are reusable and follow existing patterns.
- Ensure each component adheres to the locked palette and wireframe aesthetic.
  - **Details:**
    - Verify that all components use only allowed colors and styles.
    - Document any deviations or exceptions in `docs/DECISIONS.md`.
- Update the registry system to include new form controls.
  - **Details:**
    - Ensure the Vite-time script correctly identifies and registers new components.
    - Test with a few new components to verify functionality.
- Add documentation for each new variant in `docs/COMPONENTS.md`.
  - **Details:**
    - Include descriptions, props, and usage examples for each new component.
    - Update the table of contents and any relevant sections.

### 15.9 Full Project Subfolder Structure

**Objective:** Implement a full project subfolder structure.

**Tasks:**
- Define and document the folder structure for flows, data, and pages per project.
  - **Details:**
    - Design a consistent folder structure that supports multiple projects.
    - Document the structure in `docs/STRUCTURE.md`.
- Update SKILL-new-prototype to scaffold projects with the new structure.
  - **Details:**
    - Modify the skill to create the new folder structure when scaffolding projects.
    - Test with a few projects to verify functionality.
- Ensure existing projects can be migrated to the new structure.
  - **Details:**
    - Provide migration instructions or scripts if necessary.
    - Document any changes in `docs/DECISIONS.md`.
- Add documentation in `docs/STRUCTURE.md`.
  - **Details:**
    - Include detailed descriptions and examples of the new folder structure.
    - Ensure clarity and ease of understanding.

## 2026-04-13 — Hilton Brown Swimming: Desktop-First Assessment Tool

**Choice:** NavA (top nav) + LayoutFull (single column)

**Why:** Desktop-first prototype for video review and assessment. Managers need large screens to watch videos, review AI analysis, and take notes. Top nav provides clean, professional navigation without taking vertical space away from video player.

**Alternatives considered:**
- LayoutDashboard with sidebar: Would compress video player width
- NavB (centered links): Less conventional for professional tools
- Mobile-first layouts: Inappropriate for video-heavy workflow requiring simultaneous video viewing and note-taking

**Additional decisions:**
- Dual dashboard with toggle between Manager and Assessor views (shared entry point reduces navigation complexity)
- Sequential flow walkthrough (Flow 1 → Flow 2) mirrors real-world assessment workflow
- AI stats categorized into: time allocation, student engagement, activity metrics, instructor positioning, safety & technique
- Three note types supported: text, audio, video (flexibility for different assessment contexts)
