# ProtoKit Design Rules

**Status:** Stub — completed in Tier 2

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

No other colors. Ever.

## Forbidden Styles

- Box shadows
- Gradients
- Google Fonts
- Inline styles
- Animations/transitions (except functional open/close)
- Arbitrary rounded corners (only avatar images and pill badges)

## Typography

System font stack. No imports. Size and weight via Tailwind defaults.

## Images

All images via `<ProtoImage seed="..." width={n} height={n} />`. Grayscale applied automatically. Never use `<img>` directly. Falls back to a `bg-gray-200` placeholder if picsum.photos is unreachable.

## Spacing

Tailwind spacing scale. No arbitrary values (`p-[17px]` etc.).

---

*Full content added in T2.5*
