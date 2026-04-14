# new-screen

Add a new screen to an existing prototype.

## Question Sequence

1. **Screen Name and Route:** Name and route path (e.g., "UserProfile", "/user/profile")
2. **Flow Assignment:** Which flow does this screen belong to? (list active flows, or "none" for unattached)
3. **Flow Position:** Where in the flow? (step number or append to end)
4. **Layout Variant:** Which layout? (list options from registry, reuse or new)
5. **Nav Variant:** Which nav? (list options from registry, reuse or new)
6. **Navigation Update:** Should this screen appear in navigation? (see Navigation Planning below)
7. **Content Sections:** What sections does this screen need? (list existing variants per category, select or create)
8. **New Variants:** Confirm any new variants to create (explicit user approval required)
9. **Data Fields:** What data does this screen need? (existing JSON fields or new fields to add)
10. **Decisions:** Any non-default choices to log in DECISIONS.md?

## Navigation Planning

After determining screen name and route, ask if the new screen should appear in navigation:

**Question:** "Should this screen appear in the navigation menu?"

**Options:**
- **Primary navigation** — add to main nav (visible everywhere)
- **Contextual navigation** — add as a next-step link from another page
- **No navigation** — screen is accessed via direct links only (e.g., confirmation pages, error pages)

### If Primary Navigation Selected

Check current navigation structure in `src/projects/{activeProject}/data/{project-slug}.json`:

```
Current primary navigation:
- Dashboard → /prefix/dashboard
- Tasks → /prefix/tasks
- Settings → /prefix/settings

Add "[Screen Name]" to primary navigation?
- Position: [1-N or "end"]
- Label: "[suggested label]" (confirm or adjust)
```

**Best practices:**
- Keep primary nav to 3-5 items
- If adding would exceed 5 items, suggest moving less-used items to contextual nav
- Order by user priority (most frequently used first)

### If Contextual Navigation Selected

Ask: "Which page should link to this new screen?"

Present options:
- Pages in the same flow
- Pages that would logically lead to this screen

**Example:**
```
Which page should have a link to UserProfile?
1. Dashboard (as "View Profile" button)
2. Settings (as "Edit Profile" link)
3. Other (specify)
```

After selection, ask for link label:
```
Link label: "[suggested verb + noun]"
Examples: "View Profile", "Edit Account", "Create Task"
```

### If No Navigation Selected

Confirm this is intentional:
```
This screen won't appear in navigation and must be accessed via direct links.
Common for: confirmation pages, error pages, transactional endpoints.
Is this correct? (yes/no)
```

## Output Spec

For each invocation, the skill:

- **`src/projects/{activeProject}/pages/{ScreenName}Page.tsx`** — new page component using selected variants; **imports navigation from data JSON**
- **`src/router.tsx`** — route entry added
- **`src/projects/{activeProject}/flows/{flow-id}.json`** — updated with new step (if flow assigned)
- **`src/projects/{activeProject}/data/{project-slug}.json`** — updated with new fields (if needed) + **navigation object updated** (if nav changes confirmed)
- **`src/projects/{activeProject}/docs/warnings.md`** — entry added if unattached (or cleared if all now assigned)
- **`src/projects/{activeProject}/docs/decisions.md`** — entry added for project-specific non-default choices
- **`docs/WARNINGS.md`** — entry added for cross-project unattached screens
- **`docs/DECISIONS.md`** — entry added for framework-level non-default choices

## Navigation Object Updates

When updating `src/projects/{activeProject}/data/{project-slug}.json` with navigation changes:

### Adding to Primary Navigation

```json
{
  "navigation": {
    "logo": "Project Name",
    "username": "Persona Name",
    "primary": [
      { "label": "Dashboard", "href": "/prefix/dashboard" },
      { "label": "Tasks", "href": "/prefix/tasks" },
      { "label": "New Screen", "href": "/prefix/new-route" }  // Added
    ]
  }
}
```

### Adding Contextual Navigation

```json
{
  "navigation": {
    "primary": [...],
    "contextual": {
      "/prefix/source-page": [
        { "label": "View New Screen", "href": "/prefix/new-route" }  // Added
      ]
    }
  }
}
```

### Page Code Generation

Always import navigation from data JSON:

```tsx
import { LayoutFull } from '../../../components/variants/layout/LayoutFull'
import { VariantSlot } from '../../../components/VariantSlot'
import data from '../data/project-name.json'

export default function NewScreenPage() {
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

## Example

**Input:**
```
Screen Name: User Profile
Route: /user/profile
Flow: user-onboarding, step 3
Layout: LayoutFull (reuse)
Nav: NavA (reuse)
Navigation: Add to primary nav as "Profile" (position: end)
Content Sections:
  - PageHeader (title + edit button)
  - Form for name/email/avatar
  - Card for account stats
  - Divider
  - List of recent activities
Data Fields: Add 'bio' and 'joinDate' to user entity
Decisions: Using PageHeader component for consistency
```

**Output:**
- `UserProfilePage.tsx` created with Form, PageHeader, SectionList; imports navigation from data JSON
- Route `/user/profile` added
- `user-onboarding.json` updated with step 3
- `project.json` navigation.primary array updated with Profile link
- `project.json` user entity extended with bio, joinDate
- `docs/DECISIONS.md` entry: "Use PageHeader for screen titles across prototype"
