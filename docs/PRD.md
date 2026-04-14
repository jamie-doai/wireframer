# ProtoKit — Product Requirements Document

**Version:** 2.2  
**Status:** Active — Tier 4 Scope Management & Backend Planning features planned  
**Last Updated:** April 14, 2026

### Completion Notes

- **Tier 0 (POC):** ✅ Complete — Vite + React + Router, locked palette, hardcoded variants, static flow, workspace shell, meta rails established
- **Tier 1 (Core System):** ✅ Complete — Auto-generated registry, 13-variant library (nav, layout, hero, card, form, table, section), PrototypeContext, flow selector, hotkey system, all rails complete
- **Tier 2 (Presentation Layer):** ✅ Complete — Shared Notes / Flow / Config workspace, Mermaid flow view, ProtoImage with Picsum, all skills tested, full documentation
- **Tier 3 (Polish):** ✅ Complete — PostHog integration, direct entry to flow list, arrow-key navigation, hosting docs, collapsible progress indicator
- **Post-Tier 3:** ✅ In progress — Runtime variant swapping (edit mode), mobile-first planning, expanded variant library (35 variants), per-project component registry, OutOfScope wrapper, SKILL-new-prototype rewrite

**Component Library Status:** 35 variants across 13 categories + 1 UI atom (OutOfScope). Includes mobile-first nav (NavD hamburger, NavE bottom tab), LayoutMobile, inline-action table (TableD), SectionAlert, SectionFeed, DrawerA, and per-project variant support via `src/components/projects/{slug}/`.

---

## 1. Overview

### 1.1 Product Summary

ProtoKit is a local React boilerplate for building interactive lo-fi wireframe prototypes fast. One repo per client project — clone, scaffold, build. Screens are composed from a named component registry via Cursor chat. No backend, no design system overhead, no production tooling noise.

### 1.2 Core Problem

Existing prototyping tools are either too high-fidelity, too slow to iterate, or produce AI output that needs significant cleanup. ProtoKit fills the gap: interactive, clickable, clearly wireframe-grade, built fast from reusable parts.

### 1.3 Success Criteria

- A new prototype screen scaffolded in under 3 minutes via Cursor chat
- Clients can navigate flows without developer guidance
- All prototypes are visually consistent and unambiguously lo-fi
- Agent defaults to existing components; new ones require explicit confirmation
- Any prototype can be cloned and adapted without manual cleanup

---

## 2. Architecture Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Scope | One repo per client prototype | No cross-contamination, simpler scoping, easy to share |
| Framework | Vite + React + TypeScript | Fast dev server, minimal config |
| Routing | React Router v6 | Real URLs, back/forward, link-driven navigation |
| Styling | Tailwind CSS (restricted palette) | Utility-first, minimal file count |
| Config location | `/src/config/` | Inside Vite module graph — statically importable, TS-typed, hot-reloadable |
| Registry | Auto-generated from variant `meta` exports | No manual JSON — variant files self-register |
| Data | Static JSON in `src/projects/{activeProject}/data/` plus shared framework data in `/src/data/` | No backend, no API, fully controllable |
| Variant switching | Set in `prototype.ts`, not at runtime | Removes dynamic import complexity; hot-reloads on file save |
| Presentation workspace | Read-only Notes / Flow / Config overlay | Shared control surface with variant edit mode and analytics toggle |
| Analytics | PostHog, env-var gated, added post-testing | Off by default, existing stack |
| Diagrams | Mermaid | Flow visualisation, no extra dep |
| Notes | Floating button + modal, page-level JSON | No DOM queries, no layout conflict with progress bar |

---

## 3. Two-Layer Agent Rail Architecture

ProtoKit has two distinct layers of agent guidance serving different purposes, written at different times.

### 3.1 Meta Rails — Building ProtoKit Itself

Located in `.cursor/rules/`. Active when the developer is building or extending ProtoKit.

Purpose: ensure ProtoKit is built consistently — correct file locations, naming conventions, Tailwind restrictions, registry pattern, no hardcoded data.

Files:
- `global.mdc` — always-on: palette restriction, no inline styles, no hardcoded data, no off-registry components
- `registry.mdc` — auto-attached to `variants/**/*.tsx`: must export `meta` object, naming convention, category rules
- `structure.mdc` — auto-attached to `config/**/*.ts`: schema shape, required fields

Written in Tier 0, before any code.

### 3.2 Internal Rails — Using ProtoKit to Build Prototypes

Located at the repo root. Active when an agent scaffolds screens, flows, and components within a cloned client prototype.

Purpose: guide the agent to reuse before generating, maintain flow integrity, keep `DECISIONS.md` current, enforce lo-fi constraints.

Files:
- `AGENTS.md` — behavioural rules for the scaffolding agent
- `DESIGN.md` — visual rules, locked palette, forbidden styles
- `SKILL-new-prototype.md` — scaffold a full prototype from scratch
- `SKILL-new-screen.md` — add a screen to an existing prototype
- `SKILL-new-flow.md` — add a user flow
- `SKILL-new-component.md` — create a new variant (only triggered from SKILL-new-screen)

Written in Tier 2, once the codebase structure is stable enough to reference accurately.

### 3.3 Claude Code Skills — Building ProtoKit

Located at `.claude/skills/`. Active when developing ProtoKit itself — adding variants, tracking tier progress, auditing style compliance.

| Skill | Purpose | Priority |
|---|---|---|
| `/add-variant` | Prompts for category, label, and props — creates the variant file with correct naming, `meta` export, and file location | High |
| `/tier-check` | Scans the codebase against the PRD tier feature list and reports what is built vs pending | High |
| `/palette-audit` | Greps component files for off-palette classes, inline styles, shadows, and gradients — reports violations | Situational |
| `/pre-client` | Runs the WARNINGS.md checklist: unattached screens, uncleared warnings, picsum dependency reminder | Situational |

Note: the four prototype-scaffolding skills (`/new-prototype`, `/new-screen`, `/new-flow`, `/new-component`) also live in `.claude/skills/` and are detailed in section 3.2 and section 10.

---

## 4. Design Principles

### 4.1 Wireframe-First Aesthetic

**Locked palette:**
- Background: `white`
- Surfaces: `gray-100`, `gray-200`, `gray-300`
- Text: `gray-800`
- Borders: `gray-400`
- Primary actions only: `gray-900`
- No other colours permitted

**Typography:** System font stack. No Google Fonts.

**Forbidden (enforced via meta rails and DESIGN.md):**
- Box shadows
- Gradients
- Colour outside locked palette
- Inline styles
- Animations or transitions (except functional state changes)
- Rounded corners except where semantically required (avatar, pill badge)

**Images:** Grayscale via Tailwind `grayscale`. All via `<ProtoImage>`.

### 4.2 Minimal Code Surface

- Tailwind utility classes only — no CSS modules, no styled-components
- No abstraction until third reuse
- Components receive all data as props — no internal fetching
- One file per variant

### 4.3 Reuse Over Generate

Agent always lists existing variants before creating. New components require explicit user confirmation.

### 4.4 Mobile-First Default

All planning defaults to mobile-first unless the user explicitly states desktop-first at the start of a session.

**Why:** Most SaaS products are accessed on mobile first. Designing desktop-first produces layouts that degrade on smaller screens. Mobile-first planning is now the framework default.

**How it applies:**
- Nav suggestions lead with NavD (hamburger) or NavE (bottom tab) before top-bar options
- Layout suggestions lead with LayoutFull or LayoutMobile over LayoutDashboard
- Multi-column layouts flagged as "desktop-focused" when presented
- SKILL-new-prototype asks "Mobile-first or desktop-first?" in Phase 1

---

## 5. Registry System

### 5.1 Auto-Generation

No manually maintained registry file. Each variant exports a `meta` object. A Vite-time script using `import.meta.glob` assembles the registry at dev startup.

```ts
// src/components/variants/nav/NavA.tsx
export const meta = {
  category: 'nav',
  label: 'Top nav, logo left',
}
const NavA = ({ links }: NavAProps) => { ... }
export default NavA
```

```ts
// src/config/registry.ts — assembled at dev time, do not edit manually
// Shape: { nav: { NavA: { label, file }, ... }, layout: { ... }, ... }
```

Adding a variant file automatically registers it on next dev server start.

### 5.2 Active Prototype Config

```ts
// src/config/prototype.ts
export const prototype = {
  activeProject: 'checkout',
  name: 'Checkout Flow v2',
  nav: 'NavA',
  layout: 'LayoutFull',
  data: 'checkout',
  analytics: false,
  flows: ['checkout-guest', 'checkout-returning'],
} as const
```

Edit this file to change the active project, default prototype metadata, and top-level variant defaults. Hot-reload handles the rest.

 The `flows` array is currently descriptive metadata for the active prototype and is shown in the workspace Config tab. The homepage currently lists all flow JSONs found in `src/projects/*/flows/` (plus any legacy global flows still present in `src/flows/`).

---

## 6. Folder Structure

```
/protokit
  /src
    /components
      /ui                     # Atoms — see docs/COMPONENTS.md for full inventory
        types.ts              # Shared base types imported by all atoms and variants
        # Foundation: Button, TextLink, Label, Divider, IconPlaceholder
        # Form controls: Input, Textarea, Select, Checkbox, Radio, Toggle, NumberInput, FileUpload
        # Display: Badge, Tag, Avatar, Alert, ProgressBar, Skeleton, Tooltip, EmptyState, Spinner, ProtoImage
        # Navigation & structure: Tabs, Breadcrumb, Dropdown, PageHeader
      /variants
        /nav                  # NavA, NavB, NavC
        /layout               # LayoutFull, LayoutSidebar, LayoutDashboard, LayoutCentered, LayoutTwoColumn
        /hero                 # HeroA, HeroB, HeroC
        /card                 # CardA, CardB, CardC
        /form                 # FormA, FormB, FormC, FormD (stepper)
        /table                # TableA, TableB, TableC
        /sidebar              # SidebarA, SidebarB, SidebarC
        /header               # HeaderA (logo + nav + CTA)
        /footer               # FooterA (link columns + copyright)
        /sidebar              # SidebarA, SidebarB, SidebarC
        /section              # SectionStats, SectionFeatures, SectionTimeline, SectionTestimonial, 
                              # SectionPricing, SectionFaq, SectionBlog, SectionQuote, SectionTeam,
                              # SectionCta, SectionNewsletter, SectionPartners
        /modal                # ModalA, ModalB, ModalC
        /table                # TableA, TableB, TableC
        /pagination           # Pagination
    /config
      registry.ts             # Auto-assembled from variant meta exports
      prototype.ts            # Active prototype configuration
    /pages                    # Framework-level pages (e.g. HomePage)
    /data                     # Shared framework data (e.g. notes.json)
    /projects
      /{client-slug}
        /pages                # Prototype screens
        /flows                # Flow definition JSONs
        /data                 # Dummy data JSONs, one per domain
    /panels
      PresentationWorkspace.tsx # Shared notes / flow / config overlay
      HotkeyPanel.tsx
      FlowProgress.tsx
    /context
      PrototypeContext.tsx
    /hooks
      useHotkeys.ts
      useAnalytics.ts         # No-op when analytics disabled
      usePageTracking.ts
  /docs
    DESIGN.md
    DECISIONS.md
    USERS.md
    WARNINGS.md               # Pre-presentation checklist
  /.cursor
    /rules
      global.mdc              # Meta rails: always-on
      registry.mdc            # Meta rails: variant files
      structure.mdc           # Meta rails: config files
  AGENTS.md                   # Internal rails: scaffolding behaviour
  SKILL-new-prototype.md
  SKILL-new-screen.md
  SKILL-new-flow.md
  SKILL-new-component.md
  tailwind.config.ts
  vite.config.ts
```

---

## 7. Features by Tier

### Tier 0 — POC (Prove the Concept)

**Goal:** Can an agent scaffold a screen from a registry? Does the lo-fi aesthetic hold? Is the workflow fast?

- Vite + React + Router + Tailwind (locked palette)
- 2-3 hardcoded variant components (NavA, LayoutFull, HeroA)
- One static flow with 3 screens
- JSON dummy data, passed as props
- Presentation workspace (read-only, shows active config in the Config tab)
- Meta rails in `.cursor/rules/` (global.mdc + registry.mdc stubs)
- DESIGN.md stub

Not in Tier 0: context system, hotkeys, overlay, flow tab, skills, image component.

### Tier 1 — Core System

**Goal:** Full registry, real flow navigation, all base variants, agent can scaffold new screens.

- Auto-generated registry from `meta` exports
- Full variant library across all categories (nav, layout, hero, card, form, table, sidebar)
- `PrototypeContext` — active flow state, step tracking
- Flow selector homepage with flow cards
- Flow progress indicator (step display at bottom of screen)
- Hotkey system (`useHotkeys`)
- Hotkey panel (`?`)
- Workspace Config tab updated to read from live registry
- `AGENTS.md` complete
- `SKILL-new-screen.md` complete and tested
- `SKILL-new-prototype.md` complete and tested
- `WARNINGS.md` pattern established

### Tier 2 — Presentation Layer

**Goal:** Ready to show to clients. Notes, flows, images, full internal rails.

- Notes tab in the shared workspace (toggled by `N`)
- `src/data/notes.json` schema — route-keyed, plain text array per route
- Flow tab (Mermaid view, `F` hotkey)
- Mermaid render pattern implemented correctly
- `<ProtoImage>` component (string seeds, grayscale)
- `SKILL-new-flow.md` complete and tested
- `SKILL-new-component.md` complete and tested
- `DECISIONS.md` and `USERS.md` templates
- `DESIGN.md` complete
- `.cursor/rules/structure.mdc` complete

### Tier 3 — Instrumentation and Polish

**Goal:** Optional enhancements for user testing and demo polish.

- PostHog integration (env-var gated, `useAnalytics`, `usePageTracking`, session replay)
- Homepage loads directly to the flow list
- Keyboard flow navigation (arrow keys step through active flow)
- Hosting workflow documented (Vercel preview or ngrok)

---

## 8. Hotkey Reference

All hotkeys are registered in `useHotkeys` and listed in the hotkey panel (`?`).

| Key | Action | Guard condition |
|---|---|---|
| `?` | Open hotkey panel | None |
| `D` | Open config tab | None |
| `N` | Open notes tab | Routes without notes show an empty-state warning |
| `F` | Open flow tab | No-op if no active flow |
| `Esc` | Close any open panel/modal | None |
| `←` / `→` | Step through active flow | Tier 3 — no-op if no active flow |

---

## 9. Feature Specifications

### 9.1 Flow Selector Homepage

Root route (`/`). Renders flow cards from `src/projects/*/flows/*.json` (plus any legacy global flow files). Each card: title, persona, description, step count. Clicking sets active flow in context and navigates to the first step route.

Flow definition schema:
```json
{
  "id": "checkout-guest",
  "title": "Guest Checkout",
  "description": "First-time buyer, no account",
  "persona": "Sarah",
  "diagram": "graph LR\n  A[Product] --> B[Cart] --> C[Checkout] --> D[Confirmation]",
  "steps": [
    { "label": "Product Page", "route": "/product" },
    { "label": "Cart", "route": "/cart" },
    { "label": "Checkout", "route": "/checkout" },
    { "label": "Confirmation", "route": "/confirmation" }
  ]
}
```

### 9.2 Notes Tab

Page-level annotations for client presentations. Notes are not attached to specific components or DOM elements — they describe the screen as a whole.

**Trigger:** Toggled by `N`. Opens the shared workspace on the Notes tab with the current page's notes as a simple ordered list.

`src/data/notes.json` keyed by route:
```json
{
  "/product": [
    "Primary CTA label is intentionally vague — testing 'Add to cart' vs 'Buy now'",
    "Image carousel is placeholder — client to supply 3-5 product shots",
    "Price display assumes single currency — no internationalisation in scope"
  ],
  "/cart": [
    "Upsell row below cart items is a hypothesis — validate click rate"
  ]
}
```

The Notes tab renders the notes list for the current route. If no notes exist for the current route, the workspace still opens and shows an explicit warning message. Closed by `Esc` or clicking outside. No persistence, no drag-and-drop. No DOM queries or position calculations required.

**Hotkey behavior:** `N` always opens the Notes tab. Routes without notes show an empty-state warning instead of silently doing nothing.

### 9.3 Flow Tab

Shared workspace Flow tab. Triggered by `F` or the stage button. Diagram string from active flow JSON.

Correct render pattern:
```tsx
useEffect(() => {
  if (!containerRef.current || !diagramString) return
  const id = `flow-${Date.now()}`
  mermaid.render(id, diagramString).then(({ svg }) => {
    if (containerRef.current) containerRef.current.innerHTML = svg
  })
}, [diagramString])
```

### 9.4 ProtoImage

```tsx
<ProtoImage seed="user-profile-avatar" width={400} height={300} />
```

URL: `https://picsum.photos/seed/{seed}/{width}/{height}`. String seed = readable, consistent. Applies `grayscale` class. Accepts `className` prop.

**Offline / network dependency:** Picsum is an external service. If the demo environment has no internet access, images will fail silently. `<ProtoImage>` must render a gray `<div>` fallback (matching `width` × `height`, `bg-gray-200`) when the image fails to load. Use the `onError` handler on the `<img>` element to toggle to the fallback. Document picsum as a known external dependency in `WARNINGS.md`.

### 9.5 Screen/Flow Integrity

Screens do not need to be attached to a flow before creation — hard enforcement blocks mid-session work. Instead, the agent appends to `WARNINGS.md`:

```md
## Unattached Screens
- [ ] /settings — created 2026-04-10, not assigned to any flow
```

`WARNINGS.md` is the pre-presentation checklist. All warnings cleared before client session.

---

## 10. Internal Agent Rails Detail

### 10.1 AGENTS.md Rules

**Reuse-first:** List all existing variants in the relevant category before generating anything. Only proceed to new if explicitly confirmed.

**Registry rule:** No component without a `meta` export. Created in the same step as the component file.

**Data rule:** No hardcoded data in component files. Import prototype data from `src/projects/{activeProject}/data/` and pass as props. Shared framework data may remain in `src/data/`.

**Style rule:** No inline styles. No off-palette colours. No shadows. System font only.

**Screen composition checklist:**
- Layout selected from registry
- Nav variant confirmed
- Each section mapped to existing or new component (new requires explicit confirmation)
- Data source identified
- Screen added to flow OR `WARNINGS.md` entry added
- `DECISIONS.md` updated if non-default choice made

### 10.2 SKILL-new-prototype Questions

1. Prototype name
2. What is it testing or exploring
3. Primary persona (name, goal, context)
4. Flows needed (plain English description of each)
5. Data domain (describe — agent generates JSON schema)
6. Nav variant (list from registry)
7. Layout variant (list from registry)
8. Known screens at this stage

### 10.3 SKILL-new-screen Questions

1. Screen purpose
2. Layout (list from registry with labels)
3. Nav variant (list from registry)
4. Sections needed (hero, cards, form, table, list...)
5. Per section: existing component or new (lists registry options per category)
6. If new: minimum viable description (triggers SKILL-new-component)
7. Data needed (existing JSON fields or new fields)
8. Flow assignment (list existing flows, or `WARNINGS.md` entry)
9. Any notes for annotation overlay

---

## 11. Constraints and Non-Goals

Not in scope: backend, real auth, data persistence, image generation, drag-and-drop annotations, collaborative editing, Figma export, production deployment pipeline.

Hard constraints: all data is JSON, all components are Tailwind-only, no component exists without a `meta` export, wireframe palette is never overridden by default.

---

## 12. Component Library Expansion (Post-Tier 3)

The core 13-variant library has been significantly expanded with 15 additional variants across multiple categories:

**Section Variants (12 total):**
- `SectionStats` — Stats grid with CardC reuse
- `SectionFeatures` — Feature grid with icons (reuses IconPlaceholder)
- `SectionTimeline` — Vertical timeline with numbered events
- `SectionTestimonial` — 2-column customer testimonial grid with quotes and attribution
- `SectionPricing` — 3-column pricing plans with features, prices, and CTA buttons (reuses Button)
- `SectionFaq` — Collapsible FAQ section with state management
- `SectionBlog` — Blog post preview cards with images, dates, and excerpts (reuses ProtoImage)
- `SectionQuote` — Highlighted quote section with optional attribution
- `SectionTeam` — Team member grid with avatar images and roles (reuses ProtoImage)
- `SectionCta` — Call-to-action banner with configurable background (reuses Button)
- `SectionNewsletter` — Email signup form section with input and submit button
- `SectionPartners` — Partner/client logo grid (4-column layout)

**Layout & Structure:**
- `LayoutTwoColumn` — Two-column layout (text left, content right) with border separator
- `HeaderA` — Logo + navigation links + CTA button
- `FooterA` — Multi-column footer with links and copyright
- `FormD` — Multi-step form stepper with progress indicators

**Navigation & Sidebar:**
- `SidebarA` — Vertical nav with full labels, active state styling
- `SidebarB` — Collapsible sections with grouped nav items
- `SidebarC` — Compact icon-only sidebar (minimal width)

**Tables:**
- `TableA` — Striped rows table with full borders
- `TableB` — Minimal table with bottom borders only
- `TableC` — Card grid layout for table data (2-column responsive grid)

**Modals:**
- `ModalA` — Confirmation dialog with Confirm/Cancel buttons
- `ModalB` — Informational modal with close button and flexible content
- `ModalC` — Form modal with submit and cancel actions

**Summary:** Total library is now **28 variants across 13 categories**, all following locked palette, registry pattern, and nested component reuse. Coverage includes complete page structure (header, nav, layout, sidebar), content sections, data display (tables, cards), forms, and overlays.

---

## 13. Scope Management & Backend Planning Features (Tier 4)

**Goal:** Bridge the gap between wireframe prototypes and production implementation by providing tools for scope documentation, backend planning, and development handoff.

### 13.1 Scope Management & Export

**Purpose:** Generate scope-of-work documents for client quotes, project management, and LLM-based estimation.

**Features:**
- **Scope-of-Work Generator** — Reads project flows, screens, and data entities to generate structured markdown/JSON scope documents
- **Telos Integration** — Export scope to Telos via MCP, create tickets per screen/flow, link to project
- **LLM-Ready Export** — Claude-optimized JSON/XML format for quote generation and requirements analysis
- **External Tool Integration** — Export to Linear, Jira, or other project management tools

**Output format:**
```markdown
# Scope of Work: {Project Name}
## Screens & Flows
- Flow 1: {name} ({N} screens)
## Data Entities
## Navigation Structure
## Technical Requirements
```

### 13.2 Feature Tracking & Visualization

**Purpose:** Track what's in scope, what's complete, and visualize project structure.

**Features:**
- **Feature Overview Panel** — New workspace panel showing all screens grouped by flow with status indicators
- **In-Scope/Out-of-Scope Markers** — Visual indicators and filtering for scope management
- **Telos Ticket Linking** — Connect features to Telos tickets, show completion status
- **View Modes:**
  - List view (grouped by flow)
  - Mermaid sitemap diagram (visual navigation structure)
  
**Data structure addition:**
```json
{
  "scope": {
    "screens": {
      "/route": {"status": "in-scope", "backend": "required"}
    },
    "features": [
      {"id": "feature-id", "name": "Name", "status": "complete", "telosTicket": "TEL-123"}
    ]
  }
}
```

### 13.3 Backend Planning Documentation

**Purpose:** Generate database schemas, API specifications, and highlight UI/backend alignment issues.

**Features:**
- **Database Schema Generator:**
  - Mermaid ERD diagrams from data entities
  - SQL CREATE TABLE statements (PostgreSQL dialect)
  - TypeScript types for backend models
  
- **API Specification Generator:**
  - OpenAPI 3.0 specs from flows and data structures
  - Endpoint list per screen
  - Request/response schemas
  
- **UI/Backend Mismatch Highlighter:**
  - Compare UI data fields with database schema
  - Highlight fields in UI that don't exist in backend
  - Show schema fields not used in any screen
  - Visual diff in Feature Overview Panel

**Example ERD output:**
```mermaid
erDiagram
    User ||--o{ Prescription : has
    Prescription ||--o{ RequestHistory : generates
```

### 13.4 App Import & Export

**Purpose:** Pull flows from existing applications and export wireframes for documentation.

**Features:**
- **Flow Importer from Existing Apps:**
  - Use cursor-ide-browser MCP to navigate existing apps
  - Capture screenshots at each step
  - Vision AI analysis to extract layout, navigation, fields
  - Generate ProtoKit flow JSON + page stubs
  
- **Screenshot Export:**
  - Navigate through each flow step programmatically
  - Capture screenshot of each screen
  - Export as PDF or ZIP with annotations from notes
  - Use case: Client handoff documentation

### 13.5 Implementation Files

```
src/
  tools/
    ScopeGenerator.ts          # Scope-of-work document generation
    ExportToTelos.ts           # Telos MCP integration
    LLMScopeExport.ts          # LLM-optimized export format
    SitemapGenerator.ts        # Mermaid sitemap diagrams
    DatabaseSchemaGenerator.ts # ERD + SQL generation
    APISpecGenerator.ts        # OpenAPI spec generation
    FlowScreenshotExporter.ts  # Screenshot export tool
  panels/
    FeatureOverviewPanel.tsx   # Feature tracking UI
```

### 13.6 Documentation

New documentation files:
- `docs/SCOPE-MANAGEMENT.md` — How to mark features in/out of scope, export workflows
- `docs/BACKEND-PLANNING.md` — Database schema generation, API specs, UI/backend alignment
- `docs/EXPORT-TOOLS.md` — Screenshot export, scope documents, LLM integration

---

## 14. Open Decisions

| Decision | Status |
|---|---|
| Hosting for client review | Open — document after first client use |
| Flow progress indicator style (bar, dots, breadcrumb) | ✅ Resolved — collapsible stage indicator with "Stage X/Y" compact view |
| Additional form control variants | Deferred — current atom set is sufficient until a real prototype exposes a missing control |
| Modal component variants | Deferred — current ModalA/B/C coverage is sufficient until a prototype needs a new interaction pattern |
| Quote generation in ProtoKit | Open — Include pricing estimation or just export data for external tools? |
| Database dialect | Open — PostgreSQL default, or support MySQL/SQLite/Prisma schema? |
| Vision AI for app import | Open — Use Figma MCP for screenshot analysis or integrate different vision model? |

---

## 15. Post-Tier 3 Action Items (In Progress)

These features are currently being implemented as extensions to the core Tier 0-3 framework.

### 15.1 Runtime Variant Swapping (Edit Mode)

**Objective:** Enable runtime swapping of variants in edit mode.

**Status:** Partially implemented — edit mode toggle exists, variant slot framework in place.

**Tasks:**
- Implement click-to-swap menu for nav and section variants
- Ensure layout swapping is not supported initially
- Update PrototypeContext to handle variant changes dynamically
- Add unit tests for variant swapping functionality

### 15.2 Mobile-First Planning

**Objective:** Default planning to mobile-first unless explicitly stated otherwise.

**Status:** ✅ Implemented — SKILL-new-prototype now asks mobile-first question in Phase 1.

### 15.3 Expanded Variant Library (35 Variants)

**Objective:** Expand the variant library to include 35 variants.

**Status:** In progress — 28 variants currently built.

**Tasks:**
- Complete remaining form control variants
- Add mobile-specific layouts and navigation patterns
- Document all variants in COMPONENTS.md

### 15.4 Per-Project Component Registry

**Objective:** Implement a per-project component registry.

**Status:** ✅ Implemented — `src/components/projects/{slug}/` structure active, auto-registration working.

### 15.5 OutOfScope Wrapper

**Objective:** Implement an OutOfScope wrapper for deferred or secondary content.

**Status:** Deferred — no current use case requiring this pattern.

**Tasks:**
- Create wrapper component with dashed border and label badge
- Update existing components to use OutOfScope where applicable
- Document usage in COMPONENTS.md

### 15.6 SKILL-new-prototype Rewrite

**Objective:** Rewrite the SKILL-new-prototype skill for improved usability.

**Status:** Ongoing — skill functional, photo/sketch analysis deferred to post-MCP integration.

**Tasks:**
- Refactor skill into more modular structure
- Improve conversational flow to handle user inputs more gracefully
- Add support for photo/sketch analysis and automatic screen extraction
- Update documentation in SKILL-new-prototype.md

### 15.7 Hosting for Client Review

**Objective:** Document hosting options for client review.

**Status:** ✅ Implemented — see `docs/HOSTING.md` for Vercel, ngrok, and GitHub Pages instructions.

### 15.8 Additional Form Control Variants

**Objective:** Implement additional form control variants.

**Status:** ✅ Implemented — TextInput, Checkbox, Radio, Select, Toggle, NumberInput, FileUpload all in `src/components/ui/`.

### 15.9 Full Project Subfolder Structure

**Objective:** Implement a full project subfolder structure.

**Status:** ✅ Implemented — see `docs/STRUCTURE.md` and `docs/FRAMEWORK-vs-PROJECTS.md` for full documentation.
