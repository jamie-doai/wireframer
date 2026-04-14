# Prescription Manager — Changelog

## 2026-04-14 — Initial scaffold

**Flow:** `prescription-change-flow` (6 steps)
1. Dashboard → /pm/dashboard
2. Prescriptions List → /pm/prescriptions
3. Prescription Detail → /pm/prescription-detail
4. Change Request → /pm/request
5. Review & Submit → /pm/confirmation
6. Confirmation → /pm/success

**Supporting screens (not in flow):**
- History → /pm/history
- Settings → /pm/settings

**Architecture:**
- Nav: NavA (top nav with logo left, links right)
- Layout: LayoutFull (single column, max-width container)
- Pattern: Dashboard/Admin App with contextual navigation

**Navigation structure:**
- Primary (4 items): Dashboard, Prescriptions, History, Settings
- Contextual links:
  - Prescriptions page → "Request Change"
  - Prescription Detail → "Request Change"
  - Change Request → "Review & Submit"

**Data entities:**
- Prescriptions (3 sample records: Lisinopril, Metformin, Sertraline)
- Request History (3 sample requests with provider notes)
- Dashboard Stats (computed: active prescriptions, pending requests, refills available)
- Request Types (5 types: refill, dosage increase/decrease, medication switch, side effects)

**Decisions made:**
- NavA + LayoutFull for clean, professional healthcare interface
- Single-column layout keeps focus on medication information
- History and Settings intentionally kept out of main flow to maintain focus
- Status badges use grayscale only per design system
- Request types configured in data JSON for easy modification
- Some request types require details field (dosage, switch, side effects), others don't (refill)

**Deferred items (future versions):**
- "Needs action" alert for expired prescriptions
- Filter/search on prescriptions list
- Refill history on prescription detail page
- Urgency/priority field for side effects
- Estimated processing time per request type
- Additional reason/notes field on review page
- "Request another change" option on success page
- Message provider feature
- Provider specialties in linked providers list
- Password change/account security in settings

---

**Last updated:** April 14, 2026
