# SKILL-new-component

Create a new variant component within a category. **Internal skill only.** Called from `SKILL-new-screen` when user confirms a new variant is needed.

## Question Sequence

1. **Component Category:** Which category? (nav, layout, hero, card, form, table, modal, section, etc.)
2. **Component Letter:** What letter? (A, B, C, D, etc. — auto-determine the next available)
3. **Component Label:** Short description (e.g., "Horizontal layout, sidebar left, nav top")
4. **Component Props:** What props does this variant accept? (list each prop, type, and whether optional)
5. **Component Content/Layout:** Sketch the DOM structure (use existing atoms, or list atoms to create)
6. **Data Integration:** Does this variant render from data props or compose children? (determine data shape)

## Output Spec

For each invocation, the skill:

- **`src/components/variants/{category}/{ComponentLetter}.tsx`** — new component with `meta` export
- **Exports:** Named component (`export function CardD`), default export for dynamic import (`export default CardD`)
- **Meta object:** `{ category: '{category}', label: '{label}' }`
- **Props type:** Named type `{ComponentName}Props` with full JSDoc
- **Registry:** Auto-picks up via `import.meta.glob` (no manual registration needed)

## Example

**Input:**
```
Category: card
Letter: D (auto-determined, next after CardC)
Label: Large stat card with optional delta indicator
Props:
  - title (string, required): stat name
  - value (number, required): numeric value
  - unit (string, optional): label after value (e.g., "%", "users")
  - delta (number, optional): change since last period (e.g., +15, -3)
  - trend (optional): "up" | "down" (visual cue)
Content:
  - Header row with title left, optional trend icon right
  - Large value display (2xl font)
  - Optional delta below value
```

**Output:**
- `src/components/variants/card/CardD.tsx` created:
  ```tsx
  import { Badge } from '../../ui/Badge'
  
  export const meta = {
    category: 'card',
    label: 'Large stat card with optional delta',
  }
  
  type CardDProps = {
    title: string
    value: number
    unit?: string
    delta?: number
    trend?: 'up' | 'down'
  }
  
  export function CardD({ title, value, unit, delta, trend }: CardDProps) {
    return (
      <div className="border border-gray-400 bg-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-800">{title}</h3>
          {trend && (
            <span className="text-xs text-gray-600">
              {trend === 'up' ? '↑' : '↓'}
            </span>
          )}
        </div>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-3xl font-medium text-gray-800">{value}</span>
          {unit && <span className="text-sm text-gray-600">{unit}</span>}
        </div>
        {delta && (
          <div className="mt-2 text-xs text-gray-600">
            {delta > 0 ? '+' : ''}{delta}
          </div>
        )}
      </div>
    )
  }
  
  export default CardD
  ```

---

**Invocation:** Called automatically from `SKILL-new-screen` when user explicitly confirms a new variant is needed and existing variants don't fit.

**Important:** Do not call this skill directly. It is only invoked from `SKILL-new-screen` as part of the screen scaffolding flow. Always use the reuse-first rule: list existing variants and ask user to choose before creating new.
