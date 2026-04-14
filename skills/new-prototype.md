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

## Phase 3 — Layout & Nav (with Wireframe Validation)

After all screens are confirmed, use text wireframes to visualize and select the layout.

### Step 1: Generate Wireframe Variations

Create text wireframes for **the most content-heavy screen** (e.g., Dashboard) showing all layout options. This gives the user a visual comparison before committing.

**ASCII Wireframe Format:**

| Element | ASCII Representation |
|---------|-------------------|
| Screen edge/frame | `+`, `-`, `\|`, corner combos |
| Horizontal divider | `------` or `======` |
| Vertical divider | `\|\|\|` or `\|\|` |
| Nav area | Labeled `Nav` with distinct border |
| Content section | `[ComponentName]` or bracketed labels |
| Sidebar | Narrow column `\|\| Sidebar \|\|` |
| Spacing | `....` or blank lines |
| Out-of-scope items | `(v2)` suffix |

**Example wireframe variations for Dashboard:**

**Option A: LayoutMobile** (single column, bottom nav)
```
+--------------------------------------+
|  [SectionStats - 3 metrics]          |
|  [Metric1]  [Metric2]  [Metric3]     |
+--------------------------------------+
|  .......... spacing ..............   |
+--------------------------------------+
|  [SectionList]                        |
|  - Item 1 description...             |
|  - Item 2 description...               |
|  - Item 3 description...               |
+--------------------------------------+
|  [SectionAlert - v2]  ~ ~ ~ ~ ~ ~    |
+======================================+
|  Dashboard  Tasks  Settings  Profile |  <- NavE bottom tabs
+--------------------------------------+
```

**Option B: LayoutFull** (single column, top nav)
```
+--------------------------------------+
|  LOGO      Dashboard  Tasks  Settings |  <- NavA top nav
+----------|||-----|||----------------+
|                                     |
|  +-----------------------------+    |
|  |||      SectionStats         |||   |
|  |||  [Metric1] [Metric2]      |||   |
|  +-----------------------------+    |
|  .......... spacing ..............  |
|  +-----------------------------+    |
|  |||      SectionList          |||   |
|  |||  - Item 1                 |||   |
|  |||  - Item 2                 |||   |
|  +-----------------------------+    |
|                                     |
|  [SectionAlert - v2]  ~ ~ ~ ~ ~     |
|                                     |
+-------------------------------------+
```

**Option C: LayoutDashboard** (sidebar + main)
```
+-----|||--------------------------------------+
|     |||                                      |
|  S  |||  [SectionStats - 3 metrics]          |
|  I  |||  [Metric1]  [Metric2]  [Metric3]     |
|  D  |||                                      |
|  E  |||  .......... spacing ..............    |
|     |||                                      |
|  B  |||  [SectionList]                        |
|  A  |||  - Item 1 description...              |
|  R  |||  - Item 2 description...              |
|     |||  - Item 3 description...              |
|     |||                                      |
|     |||  [SectionAlert - v2]  ~ ~ ~ ~ ~      |
|     |||                                      |
+-----|||--------------------------------------+
       NavD hamburger (collapsed)
```

Present to user:
> "Here is how your most complex screen (Dashboard) would look in different layouts. Which layout structure fits your content best?"

### Step 2: Select Layout

User picks a layout based on the wireframe preview. Flag any concerns:

- **LayoutMobile**: Best for app-style, focused tasks, 3-5 primary screens
- **LayoutFull**: Versatile, works on all device sizes
- **LayoutDashboard**: Best for data-heavy admin/analytics with many sections
- **LayoutSidebar**: Good when persistent navigation context is needed

### Step 3: Validate All Screens

Generate wireframes for **all confirmed screens** using the selected layout.

Present:
> "Here are the wireframes for all screens in **LayoutFull**:
>
> [wireframes shown]
>
> Does this layout work across all your screens?"

**If user approves:** Proceed to nav selection (Step 4).

**If user wants changes:**
> "What would you like to adjust?"

Options:
- Try a different layout (return to Step 1)
- Adjust component placement (return to Phase 2 to modify screen sections)
- Continue with this layout (proceed to Step 4)

### Step 4: Select Nav Variant

Present nav options compatible with the confirmed layout:

| Layout | Compatible Nav Variants |
|--------|------------------------|
| LayoutMobile | NavE (bottom tabs), NavD (hamburger) |
| LayoutFull | NavA, NavB, NavC, NavD |
| LayoutDashboard | NavD (sidebar), NavA (top) |
| LayoutSidebar | NavD (integrated) |

Flag incompatibility (e.g., NavE requires 3-5 items with icons).

### Step 5: Final Wireframe Preview

Show updated wireframes with the selected nav integrated:

> "Final wireframes with **NavD** (hamburger drawer) confirmed:
>
> [updated wireframes shown]
>
> Ready to proceed to navigation planning?"

If user flags issues, allow return to Step 4 or Step 3 as needed.

---

## Phase 3.5 — Navigation Planning

After layout and nav variant selection, plan the navigation structure. This determines what links appear in the nav component and what contextual navigation exists between screens.

### Step 1: Pattern Detection

Analyze the confirmed screens and flow to detect the project pattern. Use keyword matching on screen names and flow structure:

**Pattern Detection Rules:**

- **Assessment/Review Workflow** — if any screen name contains: assess, review, approval, sign-off, moderate, evaluate
  - Example: teacher assessment, content moderation, approval flows
  
- **Dashboard/Admin App** — if has "dashboard" screen AND 3+ total screens
  - Example: task management, analytics dashboard, CRM, admin panel
  
- **Transactional/Booking Flow** — if any screen name contains: cart, checkout, confirm, booking, payment, order
  - Example: e-commerce, booking systems, reservations
  
- **Marketing/Content Site** — if any screen name contains: landing, features, pricing, testimonials, about
  - Example: SaaS landing page, portfolio, blog

- **Custom** — if none of the above patterns match

### Step 2: Suggest Navigation Structure

Based on the detected pattern, suggest a navigation structure. Present it clearly with sections labeled.

**Pattern: Assessment/Review Workflow**
```
PRIMARY NAVIGATION (always visible in nav):
- Dashboard → /[prefix]/dashboard
- Queue/Inbox → /[prefix]/queue
- Reports → /[prefix]/reports (if reports screen exists)

CONTEXTUAL NAVIGATION (next-step links within pages):
- [First flow step] → "Start [Action]" → [Second flow step]
- [Middle steps] → "Continue" → [Next step]
- [Second-to-last step] → "Generate Report" or "Complete" → [Final step]
```

**Pattern: Dashboard/Admin App**
```
PRIMARY NAVIGATION (always visible in nav):
- Dashboard → /[prefix]/dashboard (always first)
- [Main Entity Plural] → /[prefix]/[entity-list] (e.g., Tasks, Projects, Users)
- Settings → /[prefix]/settings (if settings screen exists)

CONTEXTUAL NAVIGATION (within pages):
- List views → "Create [Entity]" → /[prefix]/[entity]/new
- Detail views → "Edit" → /[prefix]/[entity]/edit
```

**Pattern: Transactional/Booking Flow**
```
PRIMARY NAVIGATION (always visible in nav):
- Home/Browse → /[prefix]/ or /[prefix]/browse
- [Category/Search] → /[prefix]/[category] (if applicable)
- Account/Profile → /[prefix]/account (if exists)

CONTEXTUAL NAVIGATION (flow progression):
- Browse/Detail → "Add to Cart" or "Book" → /[prefix]/cart or /[prefix]/confirm
- Cart/Confirm → "Checkout" or "Complete Booking" → /[prefix]/checkout
- Checkout → auto-redirect → /[prefix]/confirmation
```

**Pattern: Marketing/Content Site**
```
PRIMARY NAVIGATION (always visible in nav):
- Home → /[prefix]/
- Features → /[prefix]/features
- Pricing → /[prefix]/pricing
- About/Testimonials → /[prefix]/about or /[prefix]/testimonials
- Contact/Sign Up → /[prefix]/contact or /[prefix]/signup

CONTEXTUAL NAVIGATION (CTAs):
- Landing/Features → "Get Started" or "Try Demo" → /[prefix]/signup or /[prefix]/demo
- Pricing → "Start Free Trial" → /[prefix]/signup
```

**Pattern: Custom**
```
PRIMARY NAVIGATION:
- [First screen] → /[prefix]/[route]
- [Key screens from flow] → /[prefix]/[route]

CONTEXTUAL NAVIGATION:
- Suggest based on flow order: each step links to next step where logical
```

### Step 3: Present and Confirm

Present the suggested structure to the user with this format:

```
Based on your screens and flow, this looks like a [Pattern Name].

I suggest this navigation structure:

PRIMARY NAVIGATION (always visible in top nav/drawer):
- [Item 1] → /route
- [Item 2] → /route
- [Item 3] → /route

CONTEXTUAL NAVIGATION (next-step links within page content):
- [Page name] → "[Action Label]" button/link → /route
- [Page name] → "[Action Label]" button/link → /route

Does this structure work for your prototype? Any changes?
```

User confirms or adjusts. Note any "future" items (screens not in this build but reserved in nav for future phases).

### Step 4: Nav Variant Compatibility Check

After structure is confirmed, verify the chosen nav variant supports it:

- **NavA/B/C** (top bar): supports primary nav only, no nested/secondary nav
- **NavD** (hamburger drawer): supports primary nav + username, expandable for longer lists
- **NavE** (bottom tab bar): requires 3-5 items with icons, primary nav only

If mismatch detected (e.g., 7 primary nav items but NavE chosen), suggest alternative:

```
Your navigation has 7 primary items, but NavE (bottom tab bar) works best with 3-5 items.

I recommend:
- NavD (hamburger drawer) — supports longer nav lists, still mobile-friendly
- Or: reduce primary nav to 5 core items, move others to contextual/in-page links

Which would you prefer?
```

### Step 5: Navigation Object Ready

Once confirmed, the navigation structure is ready to be written to the data JSON file in Phase 4.

**Best Practices to Follow:**

**Primary Navigation:**
- Keep to 3-5 items max for clarity
- Always include Dashboard/Home as first item (if applicable)
- Order by user priority (most frequently used first)
- Use clear, concise labels (1-2 words)

**Contextual Navigation:**
- Only add when flow progression is clear and linear
- Label with action verbs ("Start Assessment", "View Report", "Continue")
- Avoid if primary nav already provides easy access
- Use for linear flows where next step is obvious

**Secondary/Nested Navigation:**
- Use sparingly (adds complexity)
- Only suggest if related pages exceed 2 items
- Max 2 levels deep
- Consider if tab navigation within the page would be clearer

---

## Phase 4 — Data Model

- Ask: "What entities or data does this prototype track?" (e.g. users, projects, tasks, invoices)
- Claude proposes a sample data structure based on what was described in screens
- User confirms or adjusts
- Claude generates 3–5 sample entries per entity

**Navigation object is automatically added to the data JSON** based on the structure confirmed in Phase 3.5:

```json
{
  "navigation": {
    "logo": "Project Name",
    "username": "Persona Name",
    "primary": [
      { "label": "Dashboard", "href": "/prefix/dashboard" },
      { "label": "Item 2", "href": "/prefix/route" }
    ],
    "contextual": {
      "/prefix/route": [
        { "label": "Next Step", "href": "/prefix/next-route" }
      ]
    }
  },
  "entities": { ... }
}
```

**Navigation object rules:**
- `logo`: use project name or company name
- `username`: use persona name from Phase 1
- `primary`: array of main nav links (3-5 items)
- `secondary`: optional, only add if grouped sub-navigation was confirmed
- `contextual`: optional, only add if flow progression links were confirmed
- All `href` values must match routes that will be created in `src/router.tsx`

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

**Design validated:** Text wireframes reviewed for all screens
Layout: LayoutFull (selected via wireframe comparison)
Nav: NavD (hamburger drawer — mobile-first)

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
| `src/projects/{project-slug}/data/{project-slug}.json` | all entities with 3–5 sample entries each + **navigation object** with primary/contextual nav |
| `src/projects/{project-slug}/pages/{ScreenName}Page.tsx` | one per screen; use `OutOfScope` wrapper for out-of-scope items; **import navigation from data JSON** |
| `src/router.tsx` | add routes for all new screens |
| `src/projects/{project-slug}/docs/context.md` | per-screen: user story, design rationale, content notes, open questions |
| `src/projects/{project-slug}/docs/changelog.md` | session-level entry: what was created, nav/layout chosen, entities, **navigation structure** |
| `src/projects/{project-slug}/docs/decisions.md` | project-specific decisions that deviate from framework defaults |
| `docs/DECISIONS.md` | framework-level entry if nav or layout choice affects framework patterns |
| `docs/WARNINGS.md` | unattached screens list (all projects combined) |

### Context file template

**File:** `src/projects/{project-slug}/docs/context.md`

```md
# {Project Name} — Context

## Overview
**Prototype:** {name}  
**Persona:** {persona name and role}  
**Primary Goal:** {one sentence describing the main user goal}

## {Screen Name}
**User story:** {what the user is trying to accomplish}
**Design rationale:** {why these components were chosen}
**Content notes:** {copy, labels, placeholder text decisions}
**Decisions:** {choices made during implementation}
**Open questions:**
- [ ] {anything unresolved}
```

### Changelog file template

**File:** `src/projects/{project-slug}/docs/changelog.md`

```md
# {Project Name} — Changelog

## {YYYY-MM-DD} — Initial scaffold
- Flow: {flow-id} ({N} steps: {screen list})
- Nav: {NavX} | Layout: {LayoutX}
- Navigation: {pattern detected}, {N} primary items, {N} contextual links
- Data entities: {list}
- Out-of-scope items: {list or "none"}
```

---

## Page Generation: Navigation Usage

When generating page files, **always import navigation from the data JSON file** instead of hardcoding nav props in each page.

### Example: Standard Page with Primary Navigation

```tsx
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/project-name.json'

export default function DashboardPage() {
  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      {/* page content */}
    </LayoutFull>
  )
}
```

### Example: Page with Contextual Navigation

If the page has contextual navigation (next-step links), render them within the page content:

```tsx
import { Link } from 'react-router-dom'
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/project-name.json'

export default function VideoPrepPage() {
  const navProps = {
    logo: data.navigation.logo,
    username: data.navigation.username,
    links: data.navigation.primary,
  }

  // Get contextual nav for this route
  const contextualNav = data.navigation.contextual?.['/prefix/video-prep'] || []

  return (
    <LayoutFull nav={<VariantSlot category="nav" props={navProps} />}>
      {/* page content */}
      
      {/* Contextual navigation at bottom of content */}
      {contextualNav.length > 0 && (
        <div className="mt-6 flex gap-3">
          {contextualNav.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-800"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </LayoutFull>
  )
}
```

### Example: NavE (Bottom Tab Bar)

For NavE which uses a different prop structure (tabs with icons):

```tsx
import { LayoutMobile } from '../../../components/variants/layout/LayoutMobile'
import { NavE } from '../../../components/variants/nav/NavE'
import data from '../data/project-name.json'

export default function DashboardPage() {
  // NavE expects 'tabs' prop with icon field
  const nav = <NavE tabs={data.navigation.primary} />

  return (
    <LayoutMobile nav={nav}>
      {/* page content */}
    </LayoutMobile>
  )
}
```

**Note:** For NavE, ensure the navigation object in data JSON includes icon fields:

```json
{
  "navigation": {
    "primary": [
      { "label": "Dashboard", "href": "/prefix/dashboard", "icon": "📊" },
      { "label": "Tasks", "href": "/prefix/tasks", "icon": "✓" },
      { "label": "Settings", "href": "/prefix/settings", "icon": "⚙" }
    ]
  }
}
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
