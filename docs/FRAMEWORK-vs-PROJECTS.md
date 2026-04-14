# ProtoKit — Framework vs Project Documentation

This document clarifies the separation between **framework-level documentation** (ProtoKit itself) and **project-level documentation** (individual wireframe prototypes).

---

## Two Modes of Operation

ProtoKit serves two distinct purposes:

| Mode | Purpose | What You're Building |
|---|---|---|
| **Building ProtoKit** | Developing the framework itself | New variants, system improvements, skill enhancements |
| **Scaffolding Prototypes** | Creating wireframes for a client | Screens, flows, and data for a specific product |

---

## Documentation Locations

### Framework-Level Documentation

Stored in `/docs/` — these describe ProtoKit itself:

| File | Purpose |
|---|---|
| `PRD.md` | Product Requirements Document — what ProtoKit is and should do |
| `DESIGN.md` | Visual design system — palette, forbidden styles, lo-fi definition |
| `COMPONENTS.md` | Component inventory — all atoms and variants available |
| `STRUCTURE.md` | Folder structure and file organization |
| `HOSTING.md` | Deployment options for prototypes |
| `BUILD-PLAN.md` | Tier-by-tier progress tracker |
| `USERS.md` | Persona templates |
| `FRAMEWORK-vs-PROJECTS.md` | This file — explains the separation |
| `DECISIONS.md` | Framework-level architectural decisions |
| `WARNINGS.md` | Cross-project unattached screens and pre-presentation checklist |

### Project-Level Documentation

Stored in `src/projects/{slug}/docs/` — these describe a specific wireframe prototype:

| File | Purpose |
|---|---|
| `context.md` | Per-screen documentation: user stories, design rationale, content notes |
| `changelog.md` | Session-level history: what was created, when, and why |
| `decisions.md` | Project-specific choices that deviate from framework defaults |
| `warnings.md` | Unattached screens and pre-presentation checklist for this project |

---

## Decision Making: Where to Log

When making a decision, ask: **"Does this affect only this project, or does it change how ProtoKit works?"**

| Decision Type | Log Location | Examples |
|---|---|---|
| **Project-specific** | `src/projects/{slug}/docs/decisions.md` | "Used CardC instead of CardA for dashboard stats" |
| **Framework-level** | `docs/DECISIONS.md` | "Added new Toggle component to ui/" |
| **Pattern for all projects** | `docs/DECISIONS.md` | "Changed default nav from NavA to NavB" |

### Examples

**Log to project decisions:**
- Choosing NavB over NavA for a specific prototype
- Adding a contextual navigation pattern unique to this flow
- Deciding to leave History/Settings out of the main flow

**Log to framework decisions:**
- Adding a new variant to the global registry
- Changing how the registry auto-generates
- Modifying the skill question sequence

---

## Warning Management: Where to Log

**Project warnings** (`src/projects/{slug}/docs/warnings.md`):
- Screens intentionally not assigned to the main flow
- Project-specific pre-presentation checklist items

**Framework warnings** (`docs/WARNINGS.md`):
- Unattached screens across all projects (temporary state during development)
- Framework-level pre-presentation requirements

---

## Skill Output Locations

When running skills, documentation is written to the appropriate location automatically:

### SKILL-new-prototype

| Output | Location |
|---|---|
| Context | `src/projects/{slug}/docs/context.md` |
| Changelog | `src/projects/{slug}/docs/changelog.md` |
| Project decisions | `src/projects/{slug}/docs/decisions.md` (if needed) |
| Framework decisions | `docs/DECISIONS.md` (if nav/layout non-default) |

### SKILL-new-screen

| Output | Location |
|---|---|
| Page component | `src/projects/{activeProject}/pages/{Name}Page.tsx` |
| Project warnings | `src/projects/{activeProject}/docs/warnings.md` |
| Project decisions | `src/projects/{activeProject}/docs/decisions.md` (if needed) |

---

## Separation Benefits

1. **Clean handoff:** Client project folders are self-contained — `docs/` folder includes all context needed
2. **No framework pollution:** Project-specific decisions don't clutter the framework decision log
3. **Clear ownership:** Anyone can see at a glance whether a doc belongs to ProtoKit or a specific prototype
4. **Easy archiving:** When a client project is done, its entire folder (including docs) can be archived or moved
5. **Parallel development:** Multiple client projects can exist without documentation collisions

---

## Project Documentation Template

When creating a new prototype, the project `docs/` folder should contain:

```
src/projects/{slug}/docs/
  context.md      # Per-screen user stories and rationale
  changelog.md    # Build history and session notes
  decisions.md    # Project-specific choices (optional)
  warnings.md     # Unattached screens and checklist (optional)
```

### context.md Structure

```md
# {Project Name} — Context

## Overview
**Prototype:** {name}
**Persona:** {name and role}
**Primary Goal:** {main user objective}
**Architecture:** {NavX + LayoutX, N steps, supporting screens}

## {Screen Name}
**User story:** {what the user wants to accomplish}
**Design rationale:** {why these components were chosen}
**Content notes:** {copy, labels, placeholder decisions}
**Decisions:** {specific choices made for this screen}
**Open questions:**
- [ ] {unresolved items}

## Data Structure
{Entities and fields}

## Flow Definition
{Steps and routes}
```

### changelog.md Structure

```md
# {Project Name} — Changelog

## {YYYY-MM-DD} — Initial scaffold
**Flow:** {flow-id} ({N} steps)
**Architecture:** Nav: {NavX} | Layout: {LayoutX}
**Navigation:** {pattern}, {N} primary items
**Data entities:** {list}
**Decisions made:**
- {Choice 1}
- {Choice 2}
**Deferred items:**
- {Future consideration}
```

---

## Migration Notes

If you have legacy documentation in `/docs/{project-slug}-*.md`, move it to the appropriate project folder:

```bash
# Example: move prescription-manager docs
mv docs/prescription-manager-context.md src/projects/prescription-manager/docs/context.md
mv docs/prescription-manager-changelog.md src/projects/prescription-manager/docs/changelog.md
```

After moving, update internal links if they reference the old location.

---

## Quick Reference

| If you want to... | Look in... |
|---|---|
| Understand ProtoKit's architecture | `docs/PRD.md`, `docs/DESIGN.md` |
| See available components | `docs/COMPONENTS.md` |
| Know where files go | `docs/STRUCTURE.md` |
| Deploy a prototype | `docs/HOSTING.md` |
| Understand a specific prototype | `src/projects/{slug}/docs/context.md` |
| See what changed in a prototype | `src/projects/{slug}/docs/changelog.md` |
| Know why a choice was made | Check `decisions.md` in appropriate location |

---

**Last updated:** April 14, 2026
