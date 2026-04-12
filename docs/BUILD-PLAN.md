# ProtoKit — Build Plan and Progress Tracker

**Version:** 2.0  
**Status:** Core build complete; validation and richer overlay UX deferred  
**Last Updated:** April 2026

Mark steps `[x]` when complete. Add notes inline. Each tier should be fully working before starting the next.

---

## Tier 0 — POC

**Goal:** Prove the core loop. Agent reads a registry, scaffolds a screen, lo-fi aesthetic holds, dev server runs clean.

**Done when:** You can add a new screen via Cursor chat by selecting from the registry, and the result looks unambiguously like a wireframe.

### T0.1 — Project Initialisation

- [x] `npm create vite@latest protokit -- --template react-ts`
- [x] `npm install react-router-dom`
- [x] `npm install -D tailwindcss@3 postcss autoprefixer && npx tailwindcss init -p` (pinned to v3 — config file approach; v4 has no init CLI)
- [x] `npm install clsx`
- [x] Confirm dev server runs: `npm run build` passes clean

### T0.2 — Tailwind Lockdown

- [x] Set locked palette in `tailwind.config.ts` — grays only, no colour extensions
- [x] Set system font stack as default sans
- [x] Off-palette colors blocked by replacing `theme.colors` entirely (not using extend)
- [x] Grayscale applied via Tailwind `grayscale` class — no extra config needed

### T0.3 — Folder Structure

- [x] Create all folders per PRD structure (components, config, pages, flows, data, docs, .cursor/rules)
- [x] Add `.gitkeep` files in empty folders so they commit

### T0.4 — Config Files (Static, Not Auto-Generated Yet)

- [x] Create `src/config/prototype.ts` with placeholder values
- [x] Create `src/config/registry.ts` as a manually maintained object for now (auto-gen comes in Tier 1)
- [x] Create `.env.example` with `VITE_ANALYTICS_ENABLED=false`
- [x] Create `.env.local` (gitignored) with `VITE_ANALYTICS_ENABLED=false`

### T0.5 — Meta Rails (Stub)

Write these before writing any component code. They enforce the rules from day one.

- [x] Create `.cursor/rules/global.mdc`
  - [x] Rule: Tailwind classes only — no inline styles, no CSS modules
  - [x] Rule: No colour outside `gray-*` palette
  - [x] Rule: No hardcoded data in component files
  - [x] Rule: No box shadows, gradients, or Google Fonts
  - [x] Rule: All components receive data via props
- [x] Create `.cursor/rules/registry.mdc`
  - [x] Auto-attach pattern: `src/components/variants/**/*.tsx`
  - [x] Rule: Every variant file must export a `meta` object with `category` and `label`
  - [x] Rule: Naming convention — `{CategoryName}{Letter}` (NavA, HeroB)
- [x] Create `.cursor/rules/structure.mdc` stub (full content in Tier 2)
- [x] Create `docs/DESIGN.md` stub (full content in Tier 2)
  - [x] Add locked palette with Tailwind class names
  - [x] Add forbidden styles list
- [x] Create `CLAUDE.md` at project root — Claude Code equivalent of agent rails (meta + internal rules combined)

### T0.6 — Minimal Router

- [x] Create `src/router.tsx` with `createBrowserRouter`
- [x] Root route `/` pointing to a placeholder `HomePage.tsx`
- [x] One sample route `/example` for testing
- [x] Wrap app in `RouterProvider` in `main.tsx`

### T0.7 — Three Starter Variants

These exist to validate the registry pattern and lo-fi aesthetic. Not a full library yet.

- [x] `src/components/variants/nav/NavA.tsx` — top nav, logo left, links right, exports `meta`
- [x] `src/components/variants/layout/LayoutFull.tsx` — single column, nav slot + main slot, exports `meta`
- [x] `src/components/variants/hero/HeroA.tsx` — left-aligned headline + CTA, exports `meta`
- [x] Register all three in `src/config/registry.ts` manually
- [x] Verify they render with correct palette (no off-system colours, no shadows)

### T0.8 — One Static Flow

- [x] Create `src/flows/example-flow.json` with 3 steps
- [x] Create the 3 pages manually (no skill yet)
- [x] Wire them to routes
- [x] Confirm navigation between pages via `<Link>` works
- [x] Create `src/data/example.json` with dummy data, pass to page as import

### T0.9 — Dev Panel

- [x] Create `src/panels/DevPanel.tsx`
- [x] Fixed bottom-right, collapsed by default, expands on click
- [x] Reads `prototype.ts` and displays active config as labelled pills
- [x] Serves as a lightweight control surface without dominating the presentation
- [x] Confirm it renders without interfering with page content

### T0 Checkpoint

- [x] Dev server runs clean with no console errors
- [x] Three pages are navigable via links
- [x] All three starter variants render correctly in wireframe palette
- [x] Dev panel shows correct active config
- [x] No hardcoded data in any component file
- [x] Meta rails files exist and are syntactically correct

---

## Tier 1 — Core System

**Goal:** Full registry, real flow navigation, complete base variant library, agent can scaffold new screens using SKILL-new-screen.

**Done when:** You run SKILL-new-prototype for a dummy project and get a working multi-screen prototype without writing a line of code manually.

### T1.1 — Auto-Generated Registry

- [x] Replace manual `registry.ts` with `import.meta.glob` assembly
  ```ts
  const modules = import.meta.glob('../components/variants/**/*.tsx', { eager: true })
  // assemble into { [category]: { [name]: { label } } }
  ```
- [x] Confirm existing three variants are still registered correctly
- [x] Add a new variant and verify it appears in registry without manual change
- [x] Update `.cursor/rules/registry.mdc` to reference this pattern

### T1.2 — Prototype Context

- [x] Create `src/context/PrototypeContext.tsx`
  - [x] State: active flow ID, active step index
  - [x] Actions: `setFlow(id)`, `nextStep()`, `prevStep()`, `goToStep(index)`
  - [x] Load flow definitions from `/src/flows/` via `import.meta.glob`
  - [x] Expose active flow steps for progress indicator
- [x] Wrap app root with provider in `main.tsx`

### T1.3 — Flow Selector Homepage

- [x] Update `src/pages/HomePage.tsx`
- [x] Load all flow JSONs via `import.meta.glob`
- [x] Render grid of flow cards (title, persona, description, step count)
- [x] Clicking a card: sets active flow in context, navigates to first step route
- [x] Handle empty state gracefully

### T1.4 — Flow Progress Indicator

Decide style before building: progress bar, step dots, or breadcrumb. Document choice in `DECISIONS.md`.

- [x] Create `FlowProgress` component
- [x] Renders at screen bottom when a flow is active
- [x] Shows step labels, current step highlighted
- [x] Steps are clickable (navigate + update context step index)
- [x] Hidden on homepage (`/`)

### T1.5 — Full Variant Library

Add all base variants and atoms. Full inventory in `docs/COMPONENTS.md`. Each variant must export `meta`. All use locked Tailwind palette only.

**UI Atoms — Foundation:**
- [x] `ui/types.ts` — shared base types (NavLink, SelectOption, TableColumn, ListItem, FieldDef, TabItem, BreadcrumbItem, DropdownItem, Size, Variant)
- [x] `ui/Button.tsx` — primary / secondary / ghost, sm/md/lg, renders `<Link>` if `href` provided
- [x] `ui/TextLink.tsx` — inline text hyperlink, distinct from Button
- [x] `ui/Label.tsx` — shared label markup for all form atoms
- [x] `ui/Divider.tsx` — horizontal rule with optional centered label
- [x] `ui/IconPlaceholder.tsx` — gray box with optional text label, stands in for real icons

**UI Atoms — Form controls:**
- [x] `ui/Input.tsx` — text / email / password / search, label + helper + error state
- [x] `ui/Textarea.tsx` — multi-line, label + rows + error state
- [x] `ui/Select.tsx` — native `<select>`, options array, label + error
- [x] `ui/Checkbox.tsx` — native checkbox, label + helper
- [x] `ui/Radio.tsx` — radio group, mutually exclusive options, group label
- [x] `ui/Toggle.tsx` — binary on/off switch, label right
- [x] `ui/NumberInput.tsx` — value + increment/decrement buttons
- [x] `ui/FileUpload.tsx` — dashed-border click-to-upload area, wireframe placeholder

**UI Atoms — Display:**
- [x] `ui/Badge.tsx` — default / outline / pill (`rounded-full` permitted for pill)
- [x] `ui/Tag.tsx` — removable label with optional × button
- [x] `ui/Avatar.tsx` — initials box or ProtoImage fallback, `rounded-full` permitted
- [x] `ui/Alert.tsx` — inline status message, info / success / warning / error (all grayscale)
- [x] `ui/ProgressBar.tsx` — filled bar 0–100, used for uploads / onboarding / analytics
- [x] `ui/Skeleton.tsx` — gray placeholder blocks for loading states
- [x] `ui/Tooltip.tsx` — static hover label, renders as visible callout in wireframes
- [x] `ui/EmptyState.tsx` — dashed-border placeholder, heading + subtext + optional action
- [x] `ui/Spinner.tsx` — `animate-spin` border spinner (functional animation, permitted)

**UI Atoms — Navigation & structure:**
- [x] `ui/Tabs.tsx` — horizontal tab bar, active tab underlined
- [x] `ui/Breadcrumb.tsx` — slash-separated path links
- [x] `ui/Dropdown.tsx` — button-triggered action menu, positioned item list
- [x] `ui/PageHeader.tsx` — title + optional subtitle + optional right-side CTA

**Nav variants:**
- [x] `nav/NavA.tsx` — top nav, logo left, links right
- [x] `nav/NavB.tsx` — top nav, logo left, links centered, user avatar right
- [x] `nav/NavC.tsx` — vertical sidebar nav, logo top, stacked links, user bottom

**Layout variants:**
- [x] `layout/LayoutFull.tsx` — single column, max-width container
- [x] `layout/LayoutSidebar.tsx` — fixed left sidebar + main
- [x] `layout/LayoutDashboard.tsx` — top nav + left sidebar + main
- [x] `layout/LayoutCentered.tsx` — centered panel, no nav

**Hero variants:**
- [x] `hero/HeroA.tsx` — left-aligned, headline + single CTA
- [x] `hero/HeroB.tsx` — centered, headline + subtext + two CTAs
- [x] `hero/HeroC.tsx` — split, text + CTA left, image placeholder right

**Card variants:**
- [x] `card/CardA.tsx` — image top, title, description, optional CTA
- [x] `card/CardB.tsx` — horizontal, image left, content right
- [x] `card/CardC.tsx` — stat card, large value + label + optional delta

**Form variants:**
- [x] `form/FormA.tsx` — stacked single-column
- [x] `form/FormB.tsx` — two-column grid
- [x] `form/FormC.tsx` — inline/compact row

**Table variants:**
- [x] `table/TableA.tsx` — simple, header + striped rows, text only

**Section variants:**
- [x] `section/SectionList.tsx` — vertical list
- [x] `section/SectionGrid.tsx` — responsive column grid wrapper

**Modal variants:**
- [x] `modal/ModalA.tsx` — confirmation dialog

**Pagination:**
- [x] `pagination/Pagination.tsx` — prev / next + page number buttons

### T1.6 — Hotkey System

- [x] Create `src/hooks/useHotkeys.ts`
  - [x] Register: `?`, `N`, `F`, `D`, `Esc`
  - [x] Returns open/close handlers for each panel
  - [x] Cleans up event listeners on unmount
- [x] Mount in `App.tsx`

### T1.7 — Hotkey Panel

- [x] Create `src/panels/HotkeyPanel.tsx`
- [x] Triggered by `?`
- [x] Centered floating modal, lists all hotkeys
- [x] Closed by `Esc`

### T1.8 — Dev Panel Update

- [x] Update `DevPanel.tsx` to read from live auto-generated registry
- [x] Show all active variants (one pill per category)
- [x] Exposes active config and session controls without becoming the primary editing surface

### T1.9 — WARNINGS.md Pattern

- [x] Create `WARNINGS.md` template with Unattached Screens section
- [x] Document the pattern in `AGENTS.md` (instructions for when and how to add entries)

### T1.10 — AGENTS.md (Complete)

- [x] Write reuse-first rule
- [x] Write registry rule (meta export required)
- [x] Write data rule (no hardcoded data)
- [x] Write style rule
- [x] Write screen composition checklist
- [x] Write WARNINGS.md instruction
- [x] Write DECISIONS.md instruction

### T1.11 — SKILL-new-prototype.md

- [x] Write full question sequence (8 questions)
- [x] Write output spec (files created/modified per scaffold)
- [x] Write example invocation
- [x] Test end-to-end: run skill, confirm all outputs generated correctly

### T1.12 — SKILL-new-screen.md

- [x] Write full question sequence (9 questions)
- [x] Write output spec
- [x] Write example invocation
- [x] Test: add a screen to the dummy prototype from T1.11

### T1 Checkpoint

- [x] `import.meta.glob` registry assembles correctly from all variant files
- [x] Adding a new variant file auto-registers it (no manual step)
- [x] Flow selector renders all flows, clicking navigates correctly
- [x] Flow progress indicator tracks steps across routes
- [x] All base variants render with correct palette
- [x] Hotkeys all work correctly
- [x] SKILL-new-prototype and SKILL-new-screen have been tested on a real dummy prototype
- [x] AGENTS.md complete and reviewed

---

## Tier 2 — Presentation Layer

**Goal:** Ready to present to clients. Notes, flow diagrams, images, full internal skill set.

**Done when:** You can run a client session: flows are navigable, notes explain the design, the flow diagram orients the client, images are realistic-enough placeholder photos.

### T2.1 — Notes Panel

- [x] Create `src/data/notes.json` with route-keyed structure (plain string array per route)
- [x] Create `src/panels/NotesPanel.tsx`
  - [x] Reads notes for current route from `notes.json` (import statically, key by `useLocation().pathname`)
  - [x] `N` hotkey opens modal with ordered list of note strings
  - [x] Routes without notes show an empty-state warning
  - [x] Modal closed by `Esc` or clicking outside
  - [x] No DOM queries, no position calculations
- [x] Add `N` to hotkey panel reference
- [x] Test: add notes to two routes, confirm modal content updates on navigation and empty-state warning works

### T2.2 — Flow Viewer

- [x] Install Mermaid: `npm install mermaid`
- [x] Create `src/panels/FlowViewer.tsx`
  - [x] Full-screen modal
  - [x] Reads diagram string from active flow JSON
  - [x] Renders via correct pattern (unique ID, replace innerHTML, effect on diagram change)
  - [x] Triggered by `F` hotkey
  - [x] Closed by `Esc`
- [x] Add `diagram` field to flow JSON schema
- [x] Test: verify no duplicate SVG or console errors on open/close/reopen

### T2.3 — ProtoImage Component

- [x] Create `src/components/ui/ProtoImage.tsx`
  - [x] Props: `seed` (string), `width` (number), `height` (number), `alt?`, `className?`
  - [x] URL: `https://picsum.photos/seed/{seed}/{width}/{height}`
  - [x] Applies Tailwind `grayscale` class
- [x] Integrate into CardA and CardB variants
- [x] Test: confirm images are grayscale and consistent across re-renders

### T2.4 — Internal Skill Files

- [x] `SKILL-new-flow.md` — written, tested, confirmed outputs correct
- [x] `SKILL-new-component.md` — written, tested, only invokable from SKILL-new-screen
- [x] `.cursor/rules/structure.mdc` — auto-attached to config files, schema rules

### T2.5 — Documentation Complete

- [x] `docs/DESIGN.md` — full palette, forbidden styles, image rules, spacing defaults, lo-fi definition
- [x] `docs/DECISIONS.md` — template + first 3 entries (Tailwind choice, Picsum over generation, no runtime swapping)
- [x] `docs/USERS.md` — persona template + placeholder persona

### T2 Checkpoint

- [x] Notes panel opens from hotkey/dev panel and shows either route notes or an empty-state warning
- [x] Flow viewer renders Mermaid diagram without errors on open, close, and reopen
- [x] ProtoImage renders grayscale consistently across variants
- [x] All four skills tested end-to-end on a dummy prototype
- [x] All docs files complete

---

## Tier 3 — Instrumentation and Polish

**Goal:** Optional enhancements. None of these block client use.

### T3.1 — PostHog Integration

- [x] `npm install posthog-js`
- [x] Create `src/hooks/useAnalytics.ts` — initialise if env var set, expose `track()`, no-op if disabled
- [x] Create `src/hooks/usePageTracking.ts` — fires page view on route change, no-op if disabled
- [x] Mount `usePageTracking` in `App.tsx`
- [x] Add PostHog project key to `.env.example`
- [x] Add PostHog toggle to dev panel (enable/disable within session)
- [x] Verify zero PostHog calls when `VITE_ANALYTICS_ENABLED=false`

### T3.2 — Homepage Entry

- [x] Load directly to the flow list on `HomePage.tsx`
- [x] No splash screen requirement
- [x] Keep entry path simple for faster navigation

### T3.3 — Polish

- [x] Keyboard flow navigation (left/right arrows step through active flow)
- [x] Document preferred hosting workflow (Vercel preview deploy or ngrok)
- [x] Resolve both open decisions from PRD section 11

---

## Integration Test (Deferred)

Complete this before using ProtoKit with a real client. Run it against a fresh clone.

- [ ] Clone repo into new folder
- [ ] Run SKILL-new-prototype: scaffold a complete dummy prototype via Cursor chat only
- [ ] Run SKILL-new-screen three times: select existing components each time
- [ ] Run SKILL-new-component once: create one new variant through the skill
- [ ] Run SKILL-new-flow: add a second flow
- [ ] Verify all routes are accessible via `<Link>` (no dead links)
- [ ] Verify flow progress indicator tracks correctly across navigation
- [ ] Verify notes overlay renders and toggles on `N`
- [ ] Verify flow viewer renders Mermaid and closes on `Esc`
- [ ] Verify hotkey panel lists all hotkeys correctly
- [ ] Verify ProtoImage renders grayscale in all card variants
- [ ] Verify no hardcoded data in any component file (grep check)
- [ ] Verify all used components are in registry (console check on startup)
- [ ] Verify `WARNINGS.md` has entries for any unattached screens
- [ ] Verify `DECISIONS.md` was updated during scaffolding

---

## First Client Use (Deferred)

- [ ] Clone protokit for client project
- [ ] Run SKILL-new-prototype
- [ ] Build all screens through skills, not by hand
- [ ] Present using flow selector and notes overlay
- [ ] Log any friction or workflow breakage in `DECISIONS.md`
- [ ] Backlog improvements

---

## Progress Summary

| Tier | Status | Blocker |
|---|---|---|
| T0 — POC | Complete | |
| T1 — Core System | Complete | |
| T2 — Presentation Layer | Complete | |
| T3 — Instrumentation | Complete | |
| Component Library | Complete | 28 variants + 7-step demo flow |
| Integration Test | Deferred | Ignored for now |
| First Client Use | Deferred | Ignored for now |

---

## Future Features & Backlog

### Presentation Workspace

- **Notes Workspace** — richer notes UI with route overview, draft/edit states, and structured note groups instead of a single plain modal list
- **Flow Workspace** — richer flow UI with editable step lists, diagram/detail split view, and clearer presenter controls
- **Per-slot Section Variant Swapping** — upgrade runtime swapping from category-wide state to slot-aware state so individual sections can be swapped independently

**Why:** These are the next UX layers for presenting and iterating inside ProtoKit without overloading the current minimal modal-based overlays.

### Platform Integration (MCP)

- **Figma Sync** — Import Figma designs, extract component props, auto-scaffold wireframe screens
- **Notion Integration** — Pull design notes, copy, specs into prototype annotations; sync back user research
- **Google Drive** — Import research documents, competitor analysis, user journey diagrams to inform prototype structure

**Why:** Closes the gap between design, research, and prototyping. Allows seamless flow from Figma → ProtoKit → Notion docs.

### In-App Wireframe Creator

- Visual wireframe editor inside ProtoKit (drag-drop component blocks, configure props)
- Secondary to Cursor-driven scaffolding, but useful for quick iterations
- Generates component file + route + flow entry automatically
- Live preview alongside editor

**Why:** Faster iteration for solo prototypers; removes CLI/code barrier for non-devs.

### Page Comments & Collaboration

- Floating comment threads anchored to specific screen regions (not full-page)
- Per-comment reply chains, author, timestamp
- Exported to Notion or PDF for handoff
- Real-time presence (who's viewing now)

**Why:** Enables async client feedback loops without leaving the prototype. Reduces back-and-forth emails.

### Custom Analytics Dashboard

- Self-contained completion metrics (% users reach step N, time-on-page, repeat visits)
- Funnel visualization (drop-off rates between steps)
- No external service dependency (could be embedded PostHog or self-hosted)
- Exportable as CSV for presentations

**Why:** Testing tool built-in. Clients see engagement data without third-party signup. Differentiator vs. static prototypes.

### User Journey Planner → Auto-Scaffold

- Visual journey mapping tool (Miro/FigJam-style canvas)
- Draw actors, touchpoints, flows, pain points
- AI analyzes diagram → suggests screen structure → generates wireframe stub
- Replaces blank-page problem with guided scaffolding

**Why:** Bridges research & prototyping. Removes guessing on information architecture.

### Projects Dashboard

- Multi-prototype workspace (add/archive/manage prototype projects)
- Project-level settings (default nav, layout, palette tweaks)
- Clone/duplicate prototype as starting template
- Shared project links for team collaboration (read-only or edit)

**Why:** Scales from single-user to agency use case. Encourages template reuse across clients.

### Delivery & Validation

- Run the deferred fresh-clone integration checklist before first client use
- Capture first real client-session friction in `DECISIONS.md`
- Finalize hosting guidance after first real client review cycle

**Why:** The framework is usable now, but these steps turn it from "working internally" into "trusted for repeatable client delivery."
