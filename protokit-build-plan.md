# ProtoKit — Build Plan and Progress Tracker

**Version:** 2.0  
**Status:** Not Started  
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

### T0.9 — Dev Panel (Read-Only)

- [x] Create `src/panels/DevPanel.tsx`
- [x] Fixed bottom-right, collapsed by default, expands on click
- [x] Reads `prototype.ts` and displays active config as labelled pills
- [x] No interactivity — display only
- [ ] Confirm it renders without interfering with page content

### T0 Checkpoint

- [ ] Dev server runs clean with no console errors
- [ ] Three pages are navigable via links
- [ ] All three starter variants render correctly in wireframe palette
- [ ] Dev panel shows correct active config
- [ ] No hardcoded data in any component file
- [ ] Meta rails files exist and are syntactically correct

---

## Tier 1 — Core System

**Goal:** Full registry, real flow navigation, complete base variant library, agent can scaffold new screens using SKILL-new-screen.

**Done when:** You run SKILL-new-prototype for a dummy project and get a working multi-screen prototype without writing a line of code manually.

### T1.1 — Auto-Generated Registry

- [ ] Replace manual `registry.ts` with `import.meta.glob` assembly
  ```ts
  const modules = import.meta.glob('../components/variants/**/*.tsx', { eager: true })
  // assemble into { [category]: { [name]: { label, file } } }
  ```
- [ ] Confirm existing three variants are still registered correctly
- [ ] Add a new variant and verify it appears in registry without manual change
- [ ] Update `.cursor/rules/registry.mdc` to reference this pattern

### T1.2 — Prototype Context

- [ ] Create `src/context/PrototypeContext.tsx`
  - [ ] State: active flow ID, active step index
  - [ ] Actions: `setFlow(id)`, `nextStep()`, `prevStep()`, `goToStep(index)`
  - [ ] Load flow definitions from `/src/flows/` via `import.meta.glob`
  - [ ] Expose active flow steps for progress indicator
- [ ] Wrap app root with provider in `main.tsx`

### T1.3 — Flow Selector Homepage

- [ ] Update `src/pages/HomePage.tsx`
- [ ] Load all flow JSONs via `import.meta.glob`
- [ ] Render grid of flow cards (title, persona, description, step count)
- [ ] Clicking a card: sets active flow in context, navigates to first step route
- [ ] Handle empty state gracefully

### T1.4 — Flow Progress Indicator

Decide style before building: progress bar, step dots, or breadcrumb. Document choice in `DECISIONS.md`.

- [ ] Create `FlowProgress` component
- [ ] Renders at screen bottom when a flow is active
- [ ] Shows step labels, current step highlighted
- [ ] Steps are clickable (navigate + update context step index)
- [ ] Hidden on homepage (`/`)

### T1.5 — Full Variant Library

Add all base variants and atoms. Full inventory in `docs/COMPONENTS.md`. Each variant must export `meta`. All use locked Tailwind palette only.

**UI Atoms — Foundation:**
- [ ] `ui/types.ts` — shared base types (NavLink, SelectOption, TableColumn, ListItem, FieldDef, TabItem, BreadcrumbItem, DropdownItem, Size, Variant)
- [ ] `ui/Button.tsx` — primary / secondary / ghost, sm/md/lg, renders `<Link>` if `href` provided
- [ ] `ui/TextLink.tsx` — inline text hyperlink, distinct from Button
- [ ] `ui/Label.tsx` — shared label markup for all form atoms
- [ ] `ui/Divider.tsx` — horizontal rule with optional centered label
- [ ] `ui/IconPlaceholder.tsx` — gray box with optional text label, stands in for real icons

**UI Atoms — Form controls:**
- [ ] `ui/Input.tsx` — text / email / password / search, label + helper + error state
- [ ] `ui/Textarea.tsx` — multi-line, label + rows + error state
- [ ] `ui/Select.tsx` — native `<select>`, options array, label + error
- [ ] `ui/Checkbox.tsx` — native checkbox, label + helper
- [ ] `ui/Radio.tsx` — radio group, mutually exclusive options, group label
- [ ] `ui/Toggle.tsx` — binary on/off switch, label right
- [ ] `ui/NumberInput.tsx` — value + increment/decrement buttons
- [ ] `ui/FileUpload.tsx` — dashed-border click-to-upload area, wireframe placeholder

**UI Atoms — Display:**
- [ ] `ui/Badge.tsx` — default / outline / pill (`rounded-full` permitted for pill)
- [ ] `ui/Tag.tsx` — removable label with optional × button
- [ ] `ui/Avatar.tsx` — initials box or ProtoImage fallback, `rounded-full` permitted
- [ ] `ui/Alert.tsx` — inline status message, info / success / warning / error (all grayscale)
- [ ] `ui/ProgressBar.tsx` — filled bar 0–100, used for uploads / onboarding / analytics
- [ ] `ui/Skeleton.tsx` — gray placeholder blocks for loading states
- [ ] `ui/Tooltip.tsx` — static hover label, renders as visible callout in wireframes
- [ ] `ui/EmptyState.tsx` — dashed-border placeholder, heading + subtext + optional action
- [ ] `ui/Spinner.tsx` — `animate-spin` border spinner (functional animation, permitted)
- [ ] `ui/ProtoImage.tsx` — Picsum URL + `grayscale` + gray-200 fallback on error (Tier 2)

**UI Atoms — Navigation & structure:**
- [ ] `ui/Tabs.tsx` — horizontal tab bar, active tab underlined
- [ ] `ui/Breadcrumb.tsx` — slash-separated path links
- [ ] `ui/Dropdown.tsx` — button-triggered action menu, positioned item list
- [ ] `ui/PageHeader.tsx` — title + optional subtitle + optional right-side CTA

**Nav variants:**
- [ ] `nav/NavA.tsx` — top nav, logo left, links right, optional CTA
- [ ] `nav/NavB.tsx` — top nav, logo left, links centered, user avatar right
- [ ] `nav/NavC.tsx` — vertical sidebar nav, logo top, stacked links, user bottom

**Layout variants:**
- [ ] `layout/LayoutFull.tsx` — single column, max-width container (slots: nav, children)
- [ ] `layout/LayoutSidebar.tsx` — fixed left sidebar + main (slots: nav, sidebar, children)
- [ ] `layout/LayoutDashboard.tsx` — top nav + left sidebar + main (slots: nav, sidebar, children)
- [ ] `layout/LayoutCentered.tsx` — centered panel, no nav (slot: children) — required for auth/confirmation screens

**Hero variants:**
- [ ] `hero/HeroA.tsx` — left-aligned, headline + single CTA
- [ ] `hero/HeroB.tsx` — centered, headline + subtext + two CTAs
- [ ] `hero/HeroC.tsx` — split, text + CTA left, image placeholder right

**Card variants:**
- [ ] `card/CardA.tsx` — image top, title, description, optional CTA
- [ ] `card/CardB.tsx` — horizontal, image left, content right
- [ ] `card/CardC.tsx` — stat card, large value + label + optional delta indicator

**Form variants** (all accept `fields: FieldDef[]`, no children slots)**:**
- [ ] `form/FormA.tsx` — stacked single-column
- [ ] `form/FormB.tsx` — two-column grid
- [ ] `form/FormC.tsx` — inline/compact row (filter bars, quick-edit)

**Table variants:**
- [ ] `table/TableA.tsx` — simple, header + striped rows, text only
- [ ] `table/TableB.tsx` — actionable, checkbox column + row actions + bulk-action bar
- [ ] `table/TableC.tsx` — compact stat, dense rows, right-aligned numeric columns

**Sidebar variants:**
- [ ] `sidebar/SidebarA.tsx` — app nav, stacked links, optional section headings
- [ ] `sidebar/SidebarB.tsx` — settings nav, category list
- [ ] `sidebar/SidebarC.tsx` — filter panel, collapsible checkbox + select sections

**Section variants** (new category)**:**
- [ ] `section/SectionList.tsx` — vertical list, label / description / meta rows + optional action
- [ ] `section/SectionGrid.tsx` — responsive column grid wrapper, accepts children
- [ ] `section/SectionBanner.tsx` — full-width callout, label + description + optional CTA, bordered
- [ ] `section/SectionStats.tsx` — KPI row, renders 3–4 CardC side-by-side

**Modal variants** (new category)**:**
- [ ] `modal/ModalA.tsx` — confirmation dialog, cancel + confirm buttons
- [ ] `modal/ModalB.tsx` — content modal, title + scrollable children + close button

**Pagination** (new category)**:**
- [ ] `pagination/Pagination.tsx` — prev / next + page number buttons

### T1.6 — Hotkey System

- [ ] Create `src/hooks/useHotkeys.ts`
  - [ ] Register: `?`, `N`, `F`, `D`, `Esc`
  - [ ] Returns open/close handlers for each panel
  - [ ] Cleans up event listeners on unmount
- [ ] Mount in `App.tsx`

### T1.7 — Hotkey Panel

- [ ] Create `src/panels/HotkeyPanel.tsx`
- [ ] Triggered by `?`
- [ ] Centered floating modal, lists all hotkeys
- [ ] Closed by `Esc`

### T1.8 — Dev Panel Update

- [ ] Update `DevPanel.tsx` to read from live auto-generated registry
- [ ] Show all active variants (one pill per category)
- [ ] Still read-only — no swapping

### T1.9 — WARNINGS.md Pattern

- [ ] Create `WARNINGS.md` template with Unattached Screens section
- [ ] Document the pattern in `AGENTS.md` (instructions for when and how to add entries)

### T1.10 — AGENTS.md (Complete)

- [ ] Write reuse-first rule
- [ ] Write registry rule (meta export required)
- [ ] Write data rule (no hardcoded data)
- [ ] Write style rule
- [ ] Write screen composition checklist
- [ ] Write WARNINGS.md instruction
- [ ] Write DECISIONS.md instruction

### T1.11 — SKILL-new-prototype.md

- [ ] Write full question sequence (8 questions)
- [ ] Write output spec (files created/modified per scaffold)
- [ ] Write example invocation
- [ ] Test end-to-end: run skill, confirm all outputs generated correctly

### T1.12 — SKILL-new-screen.md

- [ ] Write full question sequence (9 questions)
- [ ] Write output spec
- [ ] Write example invocation
- [ ] Test: add a screen to the dummy prototype from T1.11

### T1 Checkpoint

- [ ] `import.meta.glob` registry assembles correctly from all variant files
- [ ] Adding a new variant file auto-registers it (no manual step)
- [ ] Flow selector renders all flows, clicking navigates correctly
- [ ] Flow progress indicator tracks steps across routes
- [ ] All base variants render with correct palette
- [ ] Hotkeys all work correctly
- [ ] SKILL-new-prototype and SKILL-new-screen have been tested on a real dummy prototype
- [ ] AGENTS.md complete and reviewed

---

## Tier 2 — Presentation Layer

**Goal:** Ready to present to clients. Notes, flow diagrams, images, full internal skill set.

**Done when:** You can run a client session: flows are navigable, notes explain the design, the flow diagram orients the client, images are realistic-enough placeholder photos.

### T2.1 — Notes Panel

- [ ] Create `docs/notes.json` with route-keyed structure (plain string array per route)
- [ ] Create `src/panels/NotesPanel.tsx`
  - [ ] Reads notes for current route from `notes.json` (import statically, key by `useLocation().pathname`)
  - [ ] Floating button fixed bottom-left — hidden if no notes exist for current route
  - [ ] Clicking button opens modal with ordered list of note strings
  - [ ] `N` hotkey also toggles the modal
  - [ ] Modal closed by `Esc` or clicking outside
  - [ ] No DOM queries, no position calculations
- [ ] Add `N` to hotkey panel reference
- [ ] Test: add notes to two routes, confirm button visibility and modal content update on navigation

### T2.2 — Flow Viewer

- [ ] Install Mermaid: `npm install mermaid`
- [ ] Create `src/panels/FlowViewer.tsx`
  - [ ] Full-screen modal
  - [ ] Reads diagram string from active flow JSON
  - [ ] Renders via correct pattern (unique ID, replace innerHTML, effect on diagram change)
  - [ ] Triggered by `F` hotkey
  - [ ] Closed by `Esc`
- [ ] Add `diagram` field to flow JSON schema
- [ ] Test: verify no duplicate SVG or console errors on open/close/reopen

### T2.3 — ProtoImage Component

- [ ] Create `src/components/ui/ProtoImage.tsx`
  - [ ] Props: `seed` (string), `width` (number), `height` (number), `alt?`, `className?`
  - [ ] URL: `https://picsum.photos/seed/{seed}/{width}/{height}`
  - [ ] Applies Tailwind `grayscale` class
- [ ] Integrate into CardA and CardB variants
- [ ] Test: confirm images are grayscale and consistent across re-renders

### T2.4 — Internal Skill Files

- [ ] `SKILL-new-flow.md` — written, tested, confirmed outputs correct
- [ ] `SKILL-new-component.md` — written, tested, only invokable from SKILL-new-screen
- [ ] `.cursor/rules/structure.mdc` — auto-attached to config files, schema rules

### T2.5 — Documentation Complete

- [ ] `docs/DESIGN.md` — full palette, forbidden styles, image rules, spacing defaults, lo-fi definition
- [ ] `docs/DECISIONS.md` — template + first 3 entries (Tailwind choice, Picsum over generation, no runtime swapping)
- [ ] `docs/USERS.md` — persona template + placeholder persona

### T2 Checkpoint

- [ ] Notes panel floating button appears only on routes with notes, modal opens and closes correctly
- [ ] Flow viewer renders Mermaid diagram without errors on open, close, and reopen
- [ ] ProtoImage renders grayscale consistently across variants
- [ ] All four skills tested end-to-end on a dummy prototype
- [ ] All docs files complete

---

## Tier 3 — Instrumentation and Polish

**Goal:** Optional enhancements. None of these block client use.

### T3.1 — PostHog Integration

- [ ] `npm install posthog-js`
- [ ] Create `src/hooks/useAnalytics.ts` — initialise if env var set, expose `track()`, no-op if disabled
- [ ] Create `src/hooks/usePageTracking.ts` — fires page view on route change, no-op if disabled
- [ ] Mount `usePageTracking` in `App.tsx`
- [ ] Add PostHog project key to `.env.example`
- [ ] Add PostHog toggle to dev panel (enable/disable within session)
- [ ] Verify zero PostHog calls when `VITE_ANALYTICS_ENABLED=false`

### T3.2 — Splash Screen

- [ ] Add splash state to `HomePage.tsx`
- [ ] Show prototype name full-screen for 1.5s on load
- [ ] CSS opacity transition to flow selector (no library)
- [ ] Reads name from `prototype.ts`

### T3.3 — Polish

- [ ] Keyboard flow navigation (left/right arrows step through active flow)
- [ ] Document preferred hosting workflow (Vercel preview deploy or ngrok)
- [ ] Resolve both open decisions from PRD section 11

---

## Integration Test (Run Before First Client Use)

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

## First Client Use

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
| T0 — POC | Not Started | |
| T1 — Core System | Not Started | T0 |
| T2 — Presentation Layer | Not Started | T1 |
| T3 — Instrumentation | Not Started | T2 |
| Integration Test | Not Started | T2 |
| First Client Use | Not Started | Integration Test |
