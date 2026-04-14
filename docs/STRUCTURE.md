# ProtoKit — Project Structure

This document describes the folder organization and file locations for ProtoKit projects.

---

## Repository Layout

```
/protokit
  /src
    /components
      /ui                     # UI atoms (buttons, inputs, badges)
        types.ts              # Shared base types
        Button.tsx
        Input.tsx
        ... (26 total atoms)
      /variants               # Global variant components
        /nav                  # NavA, NavB, NavC
        /layout               # LayoutFull, LayoutSidebar, LayoutDashboard, LayoutCentered
        /hero                 # HeroA, HeroB, HeroC
        /card                 # CardA, CardB, CardC
        /form                 # FormA, FormB, FormC
        /table                # TableA, TableB, TableC
        /sidebar              # SidebarA, SidebarB, SidebarC
        /section              # SectionList, SectionGrid, SectionBanner, SectionStats
        /modal                # ModalA, ModalB
        /pagination           # Pagination
      /projects               # Per-project component variants
        /{project-slug}
          /{category}
            {ComponentName}{Letter}.tsx
    /config
      registry.ts             # Auto-assembled from variant meta exports
      prototype.ts            # Active prototype configuration
    /pages                    # Framework-level pages
      HomePage.tsx
    /data                     # Shared framework data
      notes.json
    /projects                 # Prototype content (flows, data, pages)
      /{client-slug}
        prototype.ts          # (optional) project-specific overrides
        /flows
          {flow-id}.json
        /data
          {slug}.json
        /pages
          {Name}Page.tsx
    /panels
      PresentationWorkspace.tsx
      HotkeyPanel.tsx
      FlowProgress.tsx
    /context
      PrototypeContext.tsx
    /hooks
      useHotkeys.ts
      useAnalytics.ts
      usePageTracking.ts
  /docs
    PRD.md
    DESIGN.md
    DECISIONS.md
    WARNINGS.md
    COMPONENTS.md
    BUILD-PLAN.md
    HOSTING.md
    STRUCTURE.md
    USERS.md
  /.cursor
    /rules
      global.mdc
      registry.mdc
      structure.mdc
  AGENTS.md
  SKILL-new-prototype.md
  SKILL-new-screen.md
  SKILL-new-flow.md
  SKILL-new-component.md
```

---

## Key Locations

### Variant Components

| Location | Purpose | Auto-Registered |
|---|---|---|
| `src/components/variants/{category}/` | Global variants available to all projects | Yes |
| `src/components/projects/{slug}/{category}/` | Project-specific variants | Yes |

### Prototype Content

| Content Type | Location | File Pattern |
|---|---|---|
| Flow definitions | `src/projects/{slug}/flows/` | `{flow-id}.json` |
| Dummy data | `src/projects/{slug}/data/` | `{slug}.json` |
| Page components | `src/projects/{slug}/pages/` | `{Name}Page.tsx` |

### Configuration

| File | Purpose |
|---|---|
| `src/config/prototype.ts` | Active project pointer, default nav/layout, analytics flag, flow filter |
| `src/config/registry.ts` | Auto-assembled variant registry (do not edit manually) |

---

## File Naming Conventions

### Variant Components
- **Pattern:** `{Category}{Letter}.tsx`
- **Examples:** `NavA.tsx`, `HeroB.tsx`, `CardC.tsx`
- **Requirement:** Must export `meta` object with `category` and `label`

### Project-Specific Variants
- **Pattern:** `{ProjectPrefix}{Component}{Letter}.tsx`
- **Examples:** `TaskTableA.tsx`, `SwimCardB.tsx`
- **Why:** Prevents naming collisions with global variants

### Flow Files
- **Pattern:** `{kebab-case-flow-id}.json`
- **Example:** `prescription-change-flow.json`
- **Requirement:** `id` field must match filename

### Data Files
- **Pattern:** `{project-slug}.json`
- **Example:** `prescription-manager.json`

### Page Files
- **Pattern:** `{PascalCase}Page.tsx`
- **Examples:** `DashboardPage.tsx`, `ConfirmationPage.tsx`

---

## Per-Project Structure

When scaffolding a new prototype with SKILL-new-prototype, the following structure is created:

```
src/projects/{slug}/
  /flows
    {flow-1}.json
    {flow-2}.json        # (if multiple flows)
  /data
    {slug}.json
  /pages
    {Screen1}Page.tsx
    {Screen2}Page.tsx
    ...
```

The `prototype.ts` config file at `src/config/prototype.ts` points to the active project:

```ts
export const prototype = {
  activeProject: '{slug}',  // Points to src/projects/{slug}/
  name: 'Display Name',
  nav: 'NavA',
  layout: 'LayoutFull',
  data: '{slug}',
  analytics: false,
  flows: ['{flow-1}', '{flow-2}'],
} as const
```

---

## Import Patterns

### From Project Pages

```tsx
// Global variants
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { NavA } from '../../../components/variants/nav/NavA'

// Variant slot (for runtime swapping)
import { VariantSlot } from '../../../components/VariantSlot'

// Project data
import data from '../data/{slug}.json'
```

### From Global Variants

```tsx
// UI atoms
import { Button } from '../../ui/Button'
import type { NavLink } from '../../ui/types'
```

---

## Migration Notes

### Pre-Project Structure (Legacy)

Older prototypes used flat locations:
- `src/flows/*.json`
- `src/data/*.json`
- `src/pages/*.tsx`

### Current Structure

All prototype content is scoped to `src/projects/{slug}/`. Legacy projects continue to work but should be migrated for consistency.

**Migration steps:**
1. Create `src/projects/{slug}/` with flows, data, pages subfolders
2. Move existing files to appropriate subfolders
3. Update `prototype.ts` to set `activeProject: '{slug}'`
4. Update imports in page files to use new relative paths

---

**Last updated:** April 2026
