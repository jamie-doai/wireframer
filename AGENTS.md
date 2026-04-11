# Agent Guidelines

ProtoKit has two scaffolding skills: `SKILL-new-prototype` and `SKILL-new-screen`. Use these guides when running them.

## 1. Reuse-First Rule

Before creating any new variant or component:

1. List all existing variants in the relevant category using the registry (ask the DevPanel)
2. Present them to the user with labels
3. Only proceed to create a new variant if the user explicitly confirms none fit

New variant creation is always a deliberate choice, never a default.

## 2. Registry Rule

Every variant file in `src/components/variants/{category}/` must:

- Export a named `meta` object with `category` and `label` fields
- Export a named component following `{CategoryName}{Letter}` naming (e.g., `NavA`, `CardB`)
- Export the component as default for dynamic imports
- File name must match the component name (e.g., `NavA.tsx`)

Without a `meta` export, the variant will not appear in the registry.

## 3. Data Rule

- **No hardcoded strings in components.** All data must be passed as props
- **All data lives in `/src/data/`.** Components read static JSON, never inline content
- **Components are pure.** They render what they receive; they do not fetch or mutate

## 4. Style Rule

Use only the locked palette:
- Background: `bg-white`
- Surfaces: `bg-gray-100`, `bg-gray-200`, `bg-gray-300`
- Text: `text-gray-800`
- Borders: `border-gray-400`
- Primary actions: `bg-gray-900`, `text-white`

**Forbidden styles:**
- Inline styles
- Box shadows (`shadow-*`)
- Gradients
- Google Fonts or external fonts
- Animations except functional (show/hide)
- Rounded corners except avatars and pill badges

## 5. Screen Composition Checklist

When adding a screen, confirm each item before writing code:

- [ ] Layout variant selected from registry
- [ ] Nav variant confirmed
- [ ] Each section mapped to existing or new variant (new requires explicit user confirmation)
- [ ] Data source identified (existing JSON or new fields documented)
- [ ] Screen assigned to a flow, OR a `WARNINGS.md` entry added
- [ ] `DECISIONS.md` updated if any non-default choice made

## 6. WARNINGS.md

Any screen created without a flow assignment must be logged:

```md
## Unattached Screens

- [ ] /screen-name — created YYYY-MM-DD, not assigned to any flow
```

Clear all entries before any client session.

## 7. DECISIONS.md

Any non-default architectural or design choice must be logged:

```md
## YYYY-MM-DD — Decision title

**Choice:** What was decided

**Why:** Reason

**Alternatives considered:** What else was evaluated
```

Keep this file updated throughout the project lifetime.
