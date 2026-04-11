# SKILL-new-prototype

Scaffold a complete new prototype from scratch. Runs once per client project.

## Question Sequence

1. **Project Name:** What's the name of this prototype?
2. **Primary Persona:** Name and one-sentence role (e.g., "Alice, a freelance designer")
3. **First Flow Screens:** List the screen names for the primary user flow (e.g., "Landing, Signup, Dashboard, Onboarding Complete")
4. **Nav Variant:** Which nav style? (list current options from registry)
5. **Layout Variant:** Which layout? (list current options from registry)
6. **Screen Content:** For each screen, what content sections or components are needed?
7. **Additional Flows:** Any secondary flows beyond the first?
8. **Data Model:** What entities or data does this prototype track? (e.g., users, projects, tasks)

## Output Spec

For each invocation, the skill creates:

- **`src/config/prototype.ts`** — updated with project name, nav, layout, flows array
- **`src/flows/{flow-id}.json`** — one per flow with all steps, routes, and Mermaid diagram
- **`src/data/{project-slug}.json`** — dummy data file with all entities and sample content
- **`src/pages/{ScreenName}Page.tsx`** — one component per screen using selected variants
- **`src/router.tsx`** — routes added for all new screens
- **`DECISIONS.md`** — entry documenting nav/layout choice if non-default
- **`WARNINGS.md`** — cleared (all screens are flow-assigned by design)

## Example

**Input:**
```
Project Name: SaaS Dashboard
Primary Persona: Emma, a busy project manager
First Flow Screens: Login, Dashboard, Team Settings, Logout
Nav Variant: NavB
Layout Variant: LayoutDashboard
Content: 
  - Login: form for email/password
  - Dashboard: stats cards + task list
  - Team Settings: form + member list
  - Logout: confirmation
Additional Flows: Settings (Settings > Profile, Privacy, Billing)
Data Model: users, teams, tasks, settings
```

**Output:**
- All files created
- Flows JSON with Mermaid diagrams
- Data JSON with sample users, teams, tasks
- All routes wired
- DevPanel shows "saas-dashboard" as active prototype
- DECISIONS.md has nav/layout entry
- WARNINGS.md empty (all screens assigned)
