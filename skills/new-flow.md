# new-flow

Add a new user flow (multi-screen narrative) to an existing prototype.

## Question Sequence

1. **Flow ID:** Unique slug for internal use (e.g., "user-onboarding", "checkout")
2. **Flow Title:** Display name (e.g., "User Onboarding")
3. **Flow Description:** One sentence explaining the flow (e.g., "Walk new users through account creation and profile setup")
4. **Flow Persona:** Primary user archetype (e.g., "Alice, a new sign-up")
5. **Flow Steps:** List of screen names and routes (e.g., `Welcome → /welcome`, `Create Account → /signup`, `Profile Setup → /profile`, `Complete → /onboarding-done`)
6. **Flow Diagram:** Mermaid graph showing the narrative (e.g., `graph LR\n  A[Welcome] --> B[Signup] --> C[Profile]`)
7. **Data Requirements:** What data or entities does this flow reference? (e.g., "user, invitation_code")
8. **New Screens:** Confirm each new screen to be created (explicit user approval)

## Output Spec

For each invocation, the skill:

- **`src/projects/{activeProject}/flows/{flow-id}.json`** — new flow definition with all steps, title, persona, and Mermaid diagram
- **`src/projects/{activeProject}/pages/{ScreenName}Page.tsx`** — one page component per new screen (reusing or creating variants)
- **`src/router.tsx`** — route entries added for all new screens
- **`src/projects/{activeProject}/data/{project-slug}.json`** — updated with new data fields if needed (or created if missing)
- **`docs/DECISIONS.md`** — entry added if any non-default variant choices were made
- **`docs/WARNINGS.md`** — cleared if all screens are now assigned to flows

## Example

**Input:**
```
Flow ID: onboarding
Flow Title: Onboarding
Flow Description: New users create an account, set up a profile, and confirm email
Flow Persona: Jamie, a first-time user
Flow Steps:
  - Welcome → /onboarding/welcome
  - Email Signup → /onboarding/signup
  - Profile Setup → /onboarding/profile
  - Verify Email → /onboarding/verify
  - Complete → /onboarding/done
Flow Diagram: graph LR\n  A[Welcome] --> B[Signup] --> C[Profile] --> D[Verify] --> E[Done]
Data Requirements: user (email, password, name, avatar), verification_token
New Screens: All 5 screens are new
```

**Output:**
- `src/projects/{activeProject}/flows/onboarding.json` created with all 5 steps and Mermaid diagram
- `src/projects/{activeProject}/pages/{WelcomePage, SignupPage, ProfileSetupPage, VerifyEmailPage, CompletePage}.tsx` created
- `src/router.tsx` updated with all 5 routes under `/onboarding/*`
- `src/projects/{activeProject}/data/project.json` extended with user entity fields: email, password, name, avatar, verification_token
- `docs/DECISIONS.md` entry (if nav/layout choices differ from default)
- `docs/WARNINGS.md` empty (all screens are assigned)

---

**Invocation:** Called from `skills/new-screen` when user wants to create a flow first, or standalone to add flows to an existing prototype.
