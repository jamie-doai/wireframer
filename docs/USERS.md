# User Personas

Template for documenting the archetypes who will use each flow or prototype.

---

## Persona Template

```json
{
  "name": "string",
  "role": "string",
  "goal": "string",
  "context": "string",
  "constraints": "string"
}
```

### Fields

- **name:** Memorable persona name (first name + casual descriptor, e.g., "Alex, the busy founder")
- **role:** Job title or user type
- **goal:** What they want to accomplish (verb + outcome)
- **context:** Where/when they use the product (device, time, environment)
- **constraints:** What blocks them (time, knowledge, system limits)

---

## Example: E-Commerce Checkout Flow

**Name:** Alex, the mobile buyer

**Role:** Customer (retail)

**Goal:** Purchase a product quickly on a phone during a commute or break

**Context:** Using a mobile browser, 5–10 minutes available, intermittent network

**Constraints:** Small screen, can't remember password, interrupted mid-checkout

---

## Flow Personas

Add one persona per flow in `src/projects/{project-slug}/flows/{flow-id}.json` under the `persona` field. Keep it to a single string for brevity (e.g., "Alex, the mobile buyer"). Link to the full template above if detail is needed.

---

**Last updated:** April 2026
