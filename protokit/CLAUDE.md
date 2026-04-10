# ProtoKit — Claude Code Instructions

This project has two modes: **building ProtoKit** (adding/changing framework code) and **scaffolding prototypes** (creating screens, flows, and components for a client). Rules below cover both.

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

These are never permitted, regardless of context:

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
2. Export a named component following `{CategoryName}{Letter}` naming
3. Also export the component as default (for dynamic import)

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
- All data imported from `/src/data/` and passed as props
- Components are pure — they render what they receive

---

## 5. Reuse-First (When Scaffolding Screens)

Before creating any new component:

1. List all existing variants in the relevant category
2. Present them to the user with labels
3. Only proceed to create a new variant if the user explicitly confirms none fit

New variant creation is always a deliberate choice, never a default.

---

## 6. Screen Composition Checklist

When adding a screen, confirm each of the following before writing code:

- [ ] Layout selected from registry
- [ ] Nav variant confirmed
- [ ] Each section mapped to existing or new variant (new requires explicit confirmation)
- [ ] Data source identified (existing JSON or new fields documented)
- [ ] Screen assigned to a flow, OR a `WARNINGS.md` entry added for it
- [ ] `DECISIONS.md` updated if any non-default choice was made

---

## 7. File Locations

| What | Where |
|---|---|
| Variant components | `src/components/variants/{category}/` |
| UI atoms | `src/components/ui/` |
| Page files | `src/pages/` |
| Flow definitions | `src/flows/*.json` |
| Dummy data | `src/data/*.json` |
| Active config | `src/config/prototype.ts` |
| Registry (T0 manual, T1+ auto) | `src/config/registry.ts` |
| Panels | `src/panels/` |
| Docs | `docs/` |

---

## 8. WARNINGS.md

Any screen created without a flow assignment gets an entry:

```md
## Unattached Screens
- [ ] /screen-name — created YYYY-MM-DD, not assigned to any flow
```

Clear all warnings before any client session.

---

## 9. DECISIONS.md

Any non-default architectural or design choice gets a logged entry. Format:

```md
## YYYY-MM-DD — Decision title
**Choice:** What was decided
**Why:** Reason
**Alternatives considered:** What else was evaluated
```

---

## 10. TypeScript

- No `any`. No untyped casts.
- `type` for object shapes. `interface` only for declaration merging.
- Named exports only. Default exports for page files only.
- Keep functions small and pure. Props-in, JSX-out.
