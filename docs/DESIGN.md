# ProtoKit Design Rules

---

## Locked Palette

| Role | Tailwind class | Use |
|---|---|---|
| Background | `white` | Page background |
| Surface 1 | `gray-100` | Cards, panels |
| Surface 2 | `gray-200` | Inputs, table rows |
| Surface 3 | `gray-300` | Hover states, dividers |
| Text | `gray-800` | All body text |
| Borders | `gray-400` | All borders |
| Primary action | `gray-900` + `white` | CTAs, active states |

No other colors. Ever. The palette is hard-locked at build time in `tailwind.config.ts`.

## Forbidden Styles

- **Box shadows** — no `shadow-*` classes
- **Gradients** — no `bg-gradient-*`, `from-*`, `to-*`
- **Google Fonts** — system fonts only
- **Inline styles** — use Tailwind classes
- **Animations/transitions** — except functional state changes (modals opening, panels toggling)
- **Arbitrary rounded corners** — only `rounded-full` for avatars and pill badges

All forbidden styles are ruled out by `.cursor/rules/global.mdc` at author time and blocked in Tailwind config at build time.

## Typography

System font stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (configured in `tailwind.config.ts`). No external font files. Weight and size via standard Tailwind scale.

## Images

All images via `<ProtoImage seed="..." width={n} height={n} />` component. Never use `<img>` directly.

- **Source:** Picsum Photos (`https://picsum.photos/seed/{seed}/{width}/{height}`)
- **Grayscale:** Applied automatically by component with `grayscale` Tailwind class
- **Fallback:** Placeholder if picsum.photos is unreachable (network or rate limit)
- **Seed:** Must be unique and deterministic (e.g., product ID, user name) so the same image appears on re-renders

## Spacing

Tailwind spacing scale only. No arbitrary values like `p-[17px]`. Sizes: `0 0.25 0.5 1 1.5 2 2.5 3 3.5 4 5 6 7 8 9 10 12 14 16 20 24 28 32 36 40 44 48 52 56 60 64 72 80 96`.

## Lo-Fi Aesthetic

ProtoKit is intentionally minimal: wireframe-grade placeholder fidelity. This is a feature, not a limitation.

- No drop shadows, depth, or visual hierarchy beyond text contrast
- Monochrome layout emphasizes structure over decoration
- Simple borders and spacing communicate intent without distraction
- Clients understand this is the structure, not the final visual design

### What This Means in Practice

- A "card" is a white box with a gray border, not a polished design artifact
- An image is grayscale placeholder text, not production-ready photography
- Spacing is functional (readable, navigable) not aesthetically optimized
- The flow is the story; the pixels are the stage

## Hotkeys

| Key | Action |
|---|---|
| `?` | Toggle hotkey reference panel |
| `N` | Toggle notes for current route (if any exist) |
| `F` | Toggle flow diagram (if a flow is active) |
| `D` | Toggle dev panel (internal config view) |
| `Esc` | Close all open panels |

Hotkeys are disabled when focus is on an `<input>`, `<textarea>`, or `<select>`.

---

**Last updated:** April 2026
