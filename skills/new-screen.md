# new-screen

Add a new screen to an existing prototype.

## Question Sequence

1. **Screen Name and Route:** Name and route path (e.g., "UserProfile", "/user/profile")
2. **Flow Assignment:** Which flow does this screen belong to? (list active flows, or "none" for unattached)
3. **Flow Position:** Where in the flow? (step number or append to end)
4. **Layout Variant:** Which layout? (list options from registry, reuse or new)
5. **Nav Variant:** Which nav? (list options from registry, reuse or new)
6. **Content Sections:** What sections does this screen need? (list existing variants per category, select or create)
7. **New Variants:** Confirm any new variants to create (explicit user approval required)
8. **Data Fields:** What data does this screen need? (existing JSON fields or new fields to add)
9. **Decisions:** Any non-default choices to log in DECISIONS.md?

## Output Spec

For each invocation, the skill:

- **`src/projects/{activeProject}/pages/{ScreenName}Page.tsx`** — new page component using selected variants
- **`src/router.tsx`** — route entry added
- **`src/projects/{activeProject}/flows/{flow-id}.json`** — updated with new step (if flow assigned)
- **`src/projects/{activeProject}/data/{project-slug}.json`** — updated with new fields (if needed)
- **`docs/WARNINGS.md`** — entry added if unattached (or cleared if all now assigned)
- **`docs/DECISIONS.md`** — entry added for non-default choices

## Example

**Input:**
```
Screen Name: User Profile
Route: /user/profile
Flow: user-onboarding, step 3
Layout: LayoutFull (reuse)
Nav: NavA (reuse)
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
- `UserProfilePage.tsx` created with Form, PageHeader, SectionList
- Route `/user/profile` added
- `user-onboarding.json` updated with step 3
- `project.json` user entity extended with bio, joinDate
- `docs/DECISIONS.md` entry: "Use PageHeader for screen titles across prototype"
