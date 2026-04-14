# Warnings

Pre-presentation checklist. Clear all entries before any client session.

---

## Unattached Screens

Screens that exist in the router but are not assigned to any flow.

### Prescription Manager

- [ ] `/pm/history` — HistoryPage exists, accessible from nav but not in prescription-change-flow. Created 2026-04-14.
- [ ] `/pm/settings` — SettingsPage exists, accessible from nav but not in prescription-change-flow. Created 2026-04-14.

**Rationale:** These are secondary/supporting screens (request history for reference, settings for profile management). They are intentionally not part of the main "Request Prescription Change" flow to keep the flow focused on the core user journey. They remain accessible via primary navigation for user convenience.

---

## Pre-Client Session Checklist

Before sharing a prototype with clients:

- [ ] All screens in flows have corresponding routes in `src/router.tsx`
- [ ] Flow diagram labels match step labels exactly (required for interactive flow viewer)
- [ ] Notes are complete for key screens (`src/data/notes.json`)
- [ ] Flow diagrams render correctly (press `F` on any flow screen)
- [ ] Images load correctly (ProtoImage uses picsum.photos)
- [ ] Analytics is disabled for client demo (or PostHog key is set if tracking desired)
- [ ] `DECISIONS.md` is up-to-date with any non-default choices
- [ ] Unattached screens documented above are intentional

---

**Last updated:** April 2026
