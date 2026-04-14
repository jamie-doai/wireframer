# ProtoKit — Agent Instructions

Universal rules for any AI agent working in this project. Claude Code also reads `CLAUDE.md` for tool-specific config.

ProtoKit has two modes: **building ProtoKit** (adding/changing framework code) and **scaffolding prototypes** (creating screens, flows, and components for a client).

---

## Scaffolding Skills

Detailed step-by-step guides live in `skills/`:

| Skill | File |
|---|---|
| New prototype | `skills/new-prototype.md` |
| New screen | `skills/new-screen.md` |
| New flow | `skills/new-flow.md` |
| New component | `skills/new-component.md` |

Read the relevant skill file before starting that task.

---

## File Locations

| What | Where |
|---|---|
| Variant components | `src/components/variants/{category}/` |
| UI atoms | `src/components/ui/` |
| Page files | `src/projects/{activeProject}/pages/` |
| Flow definitions | `src/projects/{activeProject}/flows/*.json` |
| Dummy data | `src/projects/{activeProject}/data/*.json` |
| Active config | `src/config/prototype.ts` |
| Registry | `src/config/registry.ts` |
| Panels | `src/panels/` |
| Docs (framework) | `docs/` |
| Docs (project) | `src/projects/{activeProject}/docs/` |
| Skills | `skills/` |
| Warnings (framework) | `docs/WARNINGS.md` |
| Warnings (project) | `src/projects/{activeProject}/docs/warnings.md` |
| Decisions (framework) | `docs/DECISIONS.md` |
| Decisions (project) | `src/projects/{activeProject}/docs/decisions.md` |

---

## 1. Locked Palette — Never Override

Permitted Tailwind color classes only:

| Token | Class |
|---|---|
| Background | `bg-white` |
| Surfaces | `bg-gray-100`, `bg-gray-200`, `bg-gray-300` |
| Text | `text-gray-800` |
| Borders | `border-gray-400` |
| Primary actions | `bg-gray-900`, `text-white` |

No other color values. No hex, no RGB, no off-palette Tailwind classes. If a design requires color, it is out of scope for a wireframe.

---

## 2. Forbidden Styles

Never permitted, regardless of context:

- Inline styles (`style={{...}}`)
- Box shadows (`shadow-*`)
- Gradients (`bg-gradient-*`, `from-*`, `to-*`)
- Google Fonts or any external font
- Animations or transitions (except functional: open/closed, show/hide)
- Rounded corners except avatar images and pill badges

---

## 3. Registry Pattern

Every file in `src/components/variants/` must:

1. Export a named `meta` object with `category` and `label`
2. Export a named component following `{CategoryName}{Letter}` naming (e.g., `NavA`, `CardB`)
3. Export the component as default (for dynamic import)
4. File name must match the component name (e.g., `NavA.tsx`)

```tsx
export const meta = {
  category: 'nav',
  label: 'Top nav, logo left, links right',
}

export function NavA({ links }: NavAProps) { ... }
export default NavA
```

No component exists without a `meta` export. Create `meta` in the same step as the component.

---

## 4. Data Rules

- No hardcoded strings or content in component files
- All prototype data imported from `src/projects/{activeProject}/data/` and passed as props
- Components are pure — they render what they receive; they do not fetch or mutate

---

## 5. Reuse-First

Before creating any new component or variant:

1. List all existing variants in the relevant category
2. Present them to the user with labels
3. Only proceed to create a new variant if the user explicitly confirms none fit

New variant creation is always a deliberate choice, never a default.

---

## 6. Flow Diagram Convention

Every flow JSON file (`src/projects/{activeProject}/flows/*.json`) includes a Mermaid diagram. The diagram must follow this convention for the interactive flow viewer to work correctly:

**The text labels of Mermaid nodes must exactly match the `label` field of corresponding flow steps.**

Example — given this flow definition:
```json
{
  "diagram": "graph LR\n  A[Landing Page] --> B[Features Section] --> C[Sign Up]",
  "steps": [
    { "label": "Landing Page", "route": "/landing" },
    { "label": "Features Section", "route": "/features" },
    { "label": "Sign Up", "route": "/signup" }
  ]
}
```

The diagram nodes must read exactly `[Landing Page]`, `[Features Section]`, `[Sign Up]`. If they read `[Landing]`, `[Features]`, `[Signup]` (abbreviated), the interactive flow viewer will fail to highlight the active step and will not make those nodes clickable.

---

## 8. Screen Composition Checklist

When adding a screen, confirm each item before writing code:

- [ ] Layout selected from registry
- [ ] Nav variant confirmed
- [ ] Each section mapped to existing or new variant (new requires explicit user confirmation)
- [ ] Data source identified (existing JSON or new fields documented)
- [ ] Screen assigned to a flow, OR a `docs/WARNINGS.md` entry added
- [ ] `docs/DECISIONS.md` updated if any non-default choice was made
- [ ] Navigation links added to next logical screen(s) where contextually appropriate

---

## 9. WARNINGS.md

`docs/WARNINGS.md` — any screen created without a flow assignment gets an entry:

```md
## Unattached Screens
- [ ] /screen-name — created YYYY-MM-DD, not assigned to any flow
```

Clear all entries before any client session.

---

## 10. DECISIONS.md

`docs/DECISIONS.md` — any non-default architectural or design choice gets a logged entry:

```md
## YYYY-MM-DD — Decision title
**Choice:** What was decided
**Why:** Reason
**Alternatives considered:** What else was evaluated
```

---

## 11. TypeScript

- No `any`. No untyped casts.
- `type` for object shapes. `interface` only for declaration merging.
- Named exports only. Default exports for page files only.
- Keep functions small and pure. Props-in, JSX-out.
