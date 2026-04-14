# Prescription Manager — Context

## Overview

**Prototype:** Prescription Manager - Change Request Flow  
**Persona:** Jamie, a busy healthcare consumer managing multiple medications  
**Primary Goal:** Enable patients to view their prescriptions and submit change requests to their provider  
**Architecture:** NavA + LayoutFull, 6-step primary flow, 2 supporting screens

---

## Dashboard

**User story:** Jamie wants to see an overview of their prescription status at a glance, including active prescriptions, pending requests, and recent changes.

**Design rationale:** The dashboard serves as the landing page. It displays key metrics (active prescriptions, pending requests, refills available) and shows recent activity to encourage exploration of the app's features.

**Content notes:**
- Welcome greeting uses the patient's name from the navigation context
- Stats cards show actionable metrics
- Recent requests preview shows only the latest 2 items, with links to view all history
- Quick action buttons drive users to the main features (Prescriptions and History)

**Decisions:**
- Kept stats minimal (3 cards) to avoid overwhelming the user
- Recent requests limited to 2 items to encourage visiting full history page
- Quick actions use primary/secondary button pairing for clear hierarchy

---

## Prescriptions List

**User story:** Jamie wants to browse all their current prescriptions and see key details (dosage, frequency, refills available) at a glance.

**Design rationale:** A simple list view lets users scan their medications quickly. Each card shows the most relevant information (name, dosage, frequency, provider, refill count, status). Clicking any card navigates to the detail view or allows a quick action.

**Content notes:**
- Refills remaining displayed as a badge
- Status indicator (active/expired) helps users spot medications needing attention
- Provider name included for transparency
- Next refill date shown on the right for easy scanning

**Decisions:**
- No filter/search interface — only 3 prescriptions in data set, complexity not justified
- Status badges use grayscale only (approved = filled gray, pending = outline, rejected = muted)
- Expired prescriptions shown but clearly marked (Sertraline example)

---

## Prescription Detail

**User story:** Jamie selects a specific prescription to see full details (provider, last filled date, refills remaining) before deciding to request a change.

**Design rationale:** The detail page provides a complete view of one medication. It shows all relevant information in clear sections (basics, frequency, quantity, refill history, provider info). A status alert indicates if the prescription has expired.

**Content notes:**
- Key details displayed in a 2×2 grid for scannability
- Provider section shows name and specialty
- Expired prescriptions show a prominent alert with next steps
- Back link allows easy navigation to the list view

**Decisions:**
- No refill history on this page — history page covers this to keep detail focused
- No "refill now" quick-action button — request change button handles all actions
- Status alert uses full-width banner style for high visibility

---

## Change Request

**User story:** Jamie selects what type of change they want (refill, dosage adjustment, medication switch, etc.) and provides additional details if needed.

**Design rationale:** A multi-step request form lets users specify the exact change they want. The first step is selecting the request type, and subsequent steps gather details only if needed for that type.

**Content notes:**
- Request types include: Refill, Increase/Decrease Dosage, Switch Medication, Report Side Effects
- Some types (dosage, switch, side effects) require a details field; others (refill) do not
- An info box reminds the user which provider will review the request
- The "Review & Submit" button only appears once a type is selected

**Decisions:**
- No urgency/priority field for side effects — all side effects treated as high priority in MVP
- No estimated processing time per type — standard 24hr expectation in info box
- Request types configured in data JSON for easy modification
- Details field dynamically shown based on `requiresDetails` flag in data

---

## Review & Submit

**User story:** Jamie reviews the request summary and confirms all details are correct before submitting to their provider.

**Design rationale:** A confirmation page prevents accidental submissions. It displays a summary of the request (medication, type, details) and reminds the user which provider will receive it. A clear CTA submits the request.

**Content notes:**
- Summary displayed in a highlighted box for clarity
- Provider info included to confirm the right doctor is receiving the request
- Timeline expectation (24-hour response) set in an info box
- Two-action footer: "Go Back" (secondary) and "Submit Request" (primary)

**Decisions:**
- No additional reason/notes field — the description from previous step covers intent
- Summary box uses slightly different background for visual separation
- Back button preserves form state (conceptually) via browser history

---

## Confirmation (Success)

**User story:** After submitting, Jamie receives visual confirmation that the request was sent and knows what happens next.

**Design rationale:** The success screen provides reassurance, outlines next steps, and offers pathways back into the app. The checkmark icon and messaging make it clear the action succeeded.

**Content notes:**
- Large success icon (checkmark) signals completion
- Numbered "What happens next" section sets expectations (provider reviews, response within 24 hours, check history for updates)
- Email confirmation note at the bottom reinforces multi-channel communication
- Two call-to-action buttons: return to prescriptions (primary flow) and go to dashboard (secondary)

**Decisions:**
- No "request another change" option — primary CTAs are clear enough
- Numbered list for next steps adds sense of progression
- Email confirmation text sets expectation without requiring real email system

---

## Request History (Supporting Screen)

**User story:** Jamie checks on the status of past requests and reads provider notes/responses.

**Design rationale:** A timeline view shows all past requests chronologically. Each item displays the status, dates, and any notes from the provider. This page doubles as a conversation history between patient and provider.

**Content notes:**
- Requests sorted by submission date (newest first)
- Status badges (approved, pending, rejected) color-coded for quick scanning
- Provider notes displayed in a separate box to distinguish them from request details
- Each request shows: medication name, request type, submission date, provider name, status, and any notes

**Decisions:**
- Not included in main flow — accessible via primary nav as reference material
- No "Message Provider" feature — would require real backend infrastructure
- No fulfillment dates — current data doesn't track when prescriptions were actually filled
- Empty state provided for new users with no request history

---

## Settings (Supporting Screen)

**User story:** Jamie updates profile information, manages notification preferences, and reviews linked healthcare providers.

**Design rationale:** A simple settings page provides controls for profile, notifications, and provider management. This is a secondary feature but essential for a real product.

**Content notes:**
- Profile section includes name, email, date of birth (read-only for this prototype)
- Notification checkboxes for: provider responses, refill reminders, and weekly digests
- Linked providers list shows all connected doctors with an "unlink" option
- "Add Provider" button allows linking new providers
- Save/Cancel buttons at the bottom

**Decisions:**
- Profile fields are read-only (disabled inputs) — no backend to persist changes
- No password change/account security — out of scope for wireframe prototype
- No provider specialties shown in linked list — list kept minimal
- "Add Provider" is a stub button (visual only, no functionality)

---

## Data Structure

### Navigation
- Logo, username, primary nav items (4), contextual links per route

### Prescriptions
- Array of medication objects with: id, name, dosage, frequency, quantity, refills, dates, provider info, status

### Request History
- Array of request objects with: id, prescription name, request type, description, dates, status, provider, notes

### Dashboard Stats
- Computed values: active prescriptions, pending requests, refills available

### Request Types
- Configurable types with: id, label, description, requiresDetails flag, detailsLabel

---

## Flow Definition

**Flow ID:** `prescription-change-flow`  
**Title:** Request Prescription Change  
**Steps:** 6

1. Dashboard → /pm/dashboard
2. Prescriptions List → /pm/prescriptions
3. Prescription Detail → /pm/prescription-detail
4. Change Request → /pm/request
5. Review & Submit → /pm/confirmation
6. Confirmation → /pm/success

**Supporting screens (not in flow):**
- History → /pm/history (accessible via nav)
- Settings → /pm/settings (accessible via nav)

---

## Implementation Notes

- All pages use `VariantSlot` for nav to support runtime swapping
- LayoutFull provides consistent single-column structure
- All data imported from `prescription-manager.json`
- Status badge styling uses grayscale only per design system

---

**Last updated:** April 14, 2026
