# new-prototype

Scaffold a complete new prototype from scratch. Runs once per client project.

---

## Overview

This skill uses a 4-phase guided conversation before building anything. Do not batch all questions upfront — go back and forth with the user. Make suggestions where helpful; clearly label them as suggestions vs confirmed decisions.

**Default assumption: mobile-first.** All layout and nav suggestions assume mobile unless the user says otherwise.

---

## Phase 0 — Input Method

Before asking any questions, ask the user how they want to start:

1. **Describe it** — user gives a freeform description of the product, flow, or idea
2. **Share a sketch or photo** — user pastes or uploads an image (hand-drawn sketch, screenshot, reference)
3. **Walk me through it** — guided questions from Phase 1

**If image provided:**
- Analyse the image to extract: visible screens, navigation elements, content blocks, approximate flow order
- Present what you extracted as a numbered confirmation list:
  > "From your sketch I can see: 4 screens — Dashboard, Task List, Task Detail, Settings. The flow goes left to right. Is that right?"
- User corrects/confirms, then continue into Phase 1 with pre-populated answers

---

## Phase 1 — Flow & Intent

Goal: understand what the product does and who uses it before touching any screen names or UI choices. Go back and forth until the flow is clear and confirmed.

**Questions (not all at once — conversation style):**

1. **What is this product?** What does it do, who uses it?
2. **Primary persona** — name and one-sentence role (e.g. "Sarah, a busy project manager")
3. **The main thing the user does** — describe the journey in plain English, not screen names yet:
   > "A manager needs to assign tasks to team members, track progress, and review completed work"
4. From the description, Claude proposes:
   - A flow name
   - An ordered list of steps (plain English first, then map to screen names)
   - A Mermaid diagram showing the flow
   > "It sounds like the flow is: View tasks → Pick a task → Assign it → Mark done. Does that feel right, or are there steps missing?"
   
   Refine until the user confirms the flow.

5. **Mobile-first or desktop-first?**
   - Default: mobile-first (say so explicitly)
   - If user says desktop-first, note it and adjust all subsequent suggestions accordingly

---

## Phase 2 — Per-Screen Deep Dive

Work through each confirmed screen one at a time. Do not move to the next screen until the current one is confirmed.

**For each screen:**

1. Ask: "What is the user trying to do on the [Screen Name] screen?"
2. Ask: "What content or sections should appear on it?" (user lists)
3. Claude maps each item to a specific component variant. Label each as:
   - **[Confirmed]** — user specified this
   - **[Suggested]** — Claude is recommending this from best practice; user must explicitly accept it
   
   Example:
   > "Here's what I'm mapping for Dashboard:
   > - [Confirmed] Stats overview → SectionStats (3 metric cards)
   > - [Confirmed] Recent tasks list → SectionList
   > - [Suggested] Alert banner for overdue tasks → SectionAlert — include this?"

4. If the user flags anything as future/secondary/not-this-version, mark it as **Out of Scope**. It will be wrapped in the `OutOfScope` component in the built page so it's visually de-emphasised.

5. Present a screen summary and ask for confirmation before moving on:
   > "Dashboard confirmed:
   > - SectionStats (overdue/open/done counts)
   > - SectionList (recent 5 tasks)
   > - SectionAlert [Out of scope — v2]
   > Ready to move to Task List?"

Repeat for every screen in the flow.

---

## Phase 3 — Layout & Nav

After all screens are confirmed, choose the shell.

**Nav variant** — present mobile-first options first if mobile-first was confirmed:
- NavD: hamburger + drawer (mobile-first default)
- NavE: bottom tab bar (app-style mobile)
- NavA/B/C: top bar options (note these are "desktop-focused")

**Layout variant** — present mobile-friendly options first:
- LayoutMobile: single column, sticky nav, bottom nav slot (mobile-first default)
- LayoutFull: single column, nav + main (works well on mobile too)
- LayoutDashboard / LayoutSidebar: flag these as "desktop-focused, may feel cramped on mobile"

---

## Phase 4 — Data Model

- Ask: "What entities or data does this prototype track?" (e.g. users, projects, tasks, invoices)
- Claude proposes a sample data structure based on what was described in screens
- User confirms or adjusts
- Claude generates 3–5 sample entries per entity

---

## Final Review

Present a complete summary before building:

```
Flow: {flow-id} — {N} steps
  1. Screen Name → /route
  2. ...

Per screen:
  Dashboard:
    - [Confirmed] SectionStats
    - [Confirmed] SectionList
    - [Out of scope] SectionAlert (v2)

Nav: NavD (hamburger drawer — mobile-first)
Layout: LayoutMobile

Data entities: projects, tasks, team

Out-of-scope items: SectionAlert on Dashboard (v2)
```

User approves → build all output files.

---

## Output Files

Every run creates or updates:

| File | Notes |
|---|---|
| `src/config/prototype.ts` | activeProject, name, nav, layout, data slug, flows array |
| `src/projects/{project-slug}/flows/{flow-id}.json` | id, title, description, persona, diagram (Mermaid), steps[] |
| `src/projects/{project-slug}/data/{project-slug}.json` | all entities with 3–5 sample entries each |
| `src/projects/{project-slug}/pages/{ScreenName}Page.tsx` | one per screen; use `OutOfScope` wrapper for out-of-scope items |
| `src/router.tsx` | add routes for all new screens |
| `docs/{project-slug}-context.md` | per-screen: user story, design rationale, content notes, open questions |
| `docs/{project-slug}-changelog.md` | session-level entry: what was created, nav/layout chosen, entities |
| `docs/DECISIONS.md` | entry if nav or layout is non-default |
| `docs/WARNINGS.md` | ensure all new screens are flow-assigned; clear orphan entries |

### Context file template

```md
# {Project Name} — Context

## {Screen Name}
**User story:** {what the user is trying to accomplish}
**Design rationale:** {why these components were chosen}
**Content notes:** {copy, labels, placeholder text decisions}
**Open questions:**
- [ ] {anything unresolved}
```

### Changelog file template

```md
# {Project Name} — Changelog

## {YYYY-MM-DD} — Initial scaffold
- Flow: {flow-id} ({N} steps: {screen list})
- Nav: {NavX} | Layout: {LayoutX}
- Data entities: {list}
- Out-of-scope items: {list or "none"}
```

---

## Per-Project Component Variants

If the user needs a component that doesn't exist in the global registry, create it in:

```
src/components/projects/{project-slug}/{category}/{ComponentName}.tsx
```

Example: `src/components/projects/task-management/table/TaskTableA.tsx`

Rules:
1. Export `meta` with `category` and `label` — it will auto-register
2. Name must not collide with global variants (prefix with project name, e.g. `TaskTableA`)
3. Follow all CLAUDE.md coding conventions

---

## OutOfScope Usage

When a user flags something as future/secondary, wrap it in `OutOfScope`:

```tsx
import { OutOfScope } from '../components/ui/OutOfScope'

<OutOfScope label="v2">
  <SectionAlert type="warning" title="3 tasks overdue" />
</OutOfScope>
```

This renders with a dashed border and a small badge — visually communicates to the client that this is deferred without removing it from the wireframe.
