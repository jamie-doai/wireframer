# ProtoKit — Component Inventory

All components to build for the ProtoKit variant library. Organized by layer: atoms first, then variants by category.

---

## Composition Model

Screens are assembled from three layers:

1. **Layout** — structural chrome (columns, slots). Accepts `nav`, `sidebar`, `children` props.
2. **Variants** — slot-fillers. Nav variants go in the `nav` slot. Sidebar variants in `sidebar`. Section/card/form/table variants go inside `children`.
3. **Atoms** — building blocks used inside variants. Never used directly in page files.

A page file looks like:

```tsx
export default function SettingsPage() {
  return (
    <LayoutSidebar
      nav={<NavA logo="Acme" links={navLinks} />}
      sidebar={<SidebarB sections={settingsSections} />}
    >
      <FormB fields={profileFields} submitLabel="Save changes" />
    </LayoutSidebar>
  )
}
```

The layout owns nothing about the content. The page file is pure orchestration.

---

## Composition Rules

- Layouts own structural chrome only. No content, no data.
- All layout variants share the same slot names: `nav?`, `sidebar?`, `children`.
- Section variants are always 100% width of their container — no layout assumptions.
- Form variants are field-definition-driven (`fields: FieldDef[]`), not children-slot-driven.
- All display data arrives via props. No variant reads context or imports data files.
- All shared types live in `ui/types.ts`. Never redefine types inline in variant files.

---

## UI Atoms

Located in `src/components/ui/`. Building blocks used inside variants.

### Foundation

| File | Description |
|---|---|
| `types.ts` | Shared base types used across all atoms and variants |
| `Button.tsx` | primary / secondary / ghost variants, sm/md/lg sizes, renders `<Link>` if `href` provided |
| `TextLink.tsx` | Inline text hyperlink — distinct from Button. Used for "Forgot password?", "Terms", body-copy links |
| `Label.tsx` | Extracted label markup shared by all form atoms |
| `Divider.tsx` | Horizontal rule with optional centered label (for "— or —" patterns) |
| `IconPlaceholder.tsx` | Gray box with optional text label — stands in for real icons throughout the system |

### Form controls

| File | Description |
|---|---|
| `Input.tsx` | text / email / password / search types, label + helper text + error state |
| `Textarea.tsx` | Multi-line input with label, rows prop, error state |
| `Select.tsx` | Native `<select>`, options array, label + error state |
| `Checkbox.tsx` | Native checkbox with label and optional helper text |
| `Radio.tsx` | Radio group — mutually exclusive options, label per option, group label |
| `Toggle.tsx` | Binary on/off switch — horizontal layout, label right. Used in settings, feature flags |
| `NumberInput.tsx` | Quantity control — value + increment/decrement buttons. Used in e-commerce, limits |
| `FileUpload.tsx` | Click-to-upload area with dashed border and label — wireframe placeholder |

### Display

| File | Description |
|---|---|
| `Badge.tsx` | Inline status indicator — default / outline / pill (pill permits `rounded-full`) |
| `Tag.tsx` | Removable label with optional × button — distinct from Badge |
| `Avatar.tsx` | Initials box or ProtoImage fallback, `rounded-full` permitted |
| `Alert.tsx` | Inline status message — info / success / warning / error (all grayscale, distinguished by border weight and label) |
| `ProgressBar.tsx` | Filled bar showing a 0–100 value. Used in uploads, onboarding completion, analytics |
| `Skeleton.tsx` | Gray placeholder blocks for loading states — configurable width + height |
| `Tooltip.tsx` | Static hover label — renders as a visible callout box in wireframes |
| `EmptyState.tsx` | Dashed-border placeholder, heading + subtext + optional action button |
| `Spinner.tsx` | `animate-spin` border spinner — functional animation, permitted by DESIGN.md |
| `ProtoImage.tsx` | Picsum URL + `grayscale` class + gray-200 fallback div on load error |

### Navigation & structure

| File | Description |
|---|---|
| `Tabs.tsx` | Horizontal tab bar — active tab underlined. Used within content areas, not as page nav |
| `Breadcrumb.tsx` | Slash-separated path links. Used on detail pages, nested settings, admin pages |
| `Dropdown.tsx` | Triggered action menu — button opens a positioned list of items. Used in user menus, row action menus |
| `PageHeader.tsx` | Title + optional subtitle + optional right-side CTA. Sits at the top of every page content area |

### Shared types (`types.ts`)

```ts
export type Size = 'sm' | 'md' | 'lg'
export type Variant = 'primary' | 'secondary' | 'ghost'
export type NavLink = { label: string; href: string; active?: boolean }
export type SelectOption = { value: string; label: string }
export type TableColumn<T> = { key: keyof T; header: string; width?: string }
export type ListItem = {
  id: string
  label: string
  description?: string
  meta?: string
  action?: { label: string; href?: string; onClick?: () => void }
}
export type FieldDef = {
  id: string
  label: string
  type: 'text' | 'email' | 'password' | 'select' | 'textarea' | 'checkbox' | 'radio' | 'toggle' | 'number'
  options?: SelectOption[]
  required?: boolean
  placeholder?: string
  helperText?: string
}
export type TabItem = { id: string; label: string }
export type BreadcrumbItem = { label: string; href?: string }
export type DropdownItem = { label: string; href?: string; onClick?: () => void; danger?: boolean }
```

---

## Variant Library

Located in `src/components/variants/`. Each file exports a `meta` object and a default component.

```ts
// meta shape
export const meta = {
  category: 'nav',
  label: 'Top nav — logo left, links right',
  slots: [],                            // child slots this variant exposes
  usedIn: ['LayoutFull', 'LayoutSidebar', 'LayoutDashboard'],
} as const
```

---

### Nav (3)

| File | Label | Notes |
|---|---|---|
| `nav/NavA.tsx` | Top nav — logo left, links right, optional CTA | Standard SaaS / marketing shell |
| `nav/NavB.tsx` | Top nav — logo left, links centered, user avatar right | Tab-style app navigation |
| `nav/NavC.tsx` | Vertical sidebar nav — logo top, stacked links, user bottom | Pairs with LayoutDashboard |

Props shape shared across all nav variants:
```ts
type NavBaseProps = {
  logo: string
  links: NavLink[]
  cta?: { label: string; href: string }
  user?: { name: string; initials: string }
}
```

---

### Layout (4)

Layouts accept ReactNode slots — no data, no rendered content of their own.

| File | Label | Slots |
|---|---|---|
| `layout/LayoutFull.tsx` | Single column, max-width container | `nav`, `children` |
| `layout/LayoutSidebar.tsx` | Fixed left sidebar + main | `nav`, `sidebar`, `children` |
| `layout/LayoutDashboard.tsx` | Top nav + left sidebar + main | `nav`, `sidebar`, `children` |
| `layout/LayoutCentered.tsx` | Centered panel, no nav, narrow max-width | `children` |

`LayoutCentered` is the correct shell for: sign-in, sign-up, forgot password, onboarding gates, confirmation screens, and error pages.

---

### Hero (3)

| File | Label | Use case |
|---|---|---|
| `hero/HeroA.tsx` | Left-aligned — headline + single CTA | Simple landing page, feature intro |
| `hero/HeroB.tsx` | Centered — headline + subtext + two CTAs | SaaS product page, primary + secondary action |
| `hero/HeroC.tsx` | Split — text + CTA left, image placeholder right | Product pages, feature highlight sections |

---

### Card (3)

| File | Label | Use case |
|---|---|---|
| `card/CardA.tsx` | Image top, title, description, optional CTA | Blog grids, product listings, article feeds |
| `card/CardB.tsx` | Horizontal — image left, content right | Search results, compact feeds |
| `card/CardC.tsx` | Stat card — large value, label, optional delta | Dashboard KPI rows, analytics summaries |

CardC props:
```ts
type CardCProps = {
  label: string
  value: string
  delta?: { direction: 'up' | 'down'; value: string }
}
```

---

### Form (3)

All form variants accept a `fields: FieldDef[]` array — no children slots. The variant handles structural layout; the caller passes field definitions.

| File | Label | Use case |
|---|---|---|
| `form/FormA.tsx` | Stacked single-column, full-width fields | Contact forms, sign-up, simple settings |
| `form/FormB.tsx` | Two-column grid with section headings | Profile edit, account settings, multi-field entry |
| `form/FormC.tsx` | Inline/compact row | Filter bars, quick-edit sidebars |

Shared form variant props:
```ts
type FormVariantProps = {
  fields: FieldDef[]
  title?: string
  description?: string
  submitLabel?: string
  onSubmit?: () => void
}
```

---

### Table (3)

| File | Label | Use case |
|---|---|---|
| `table/TableA.tsx` | Simple — header + striped rows, text only | Reports, read-only data views |
| `table/TableB.tsx` | Actionable — checkbox column, row actions, bulk-action bar | Admin panels, item management |
| `table/TableC.tsx` | Compact stat — dense rows, right-aligned numeric columns | Analytics breakdowns, financial summaries |

Shared table props:
```ts
type TableBaseProps<T extends Record<string, unknown>> = {
  columns: TableColumn<T>[]
  rows: T[]
  emptyState?: { heading: string; subtext?: string }
}
```

---

### Sidebar (3)

| File | Label | Use case |
|---|---|---|
| `sidebar/SidebarA.tsx` | App nav — stacked links, optional section headings | LayoutDashboard left nav |
| `sidebar/SidebarB.tsx` | Settings nav — category list | Settings pages, documentation nav |
| `sidebar/SidebarC.tsx` | Filter panel — collapsible checkbox + select sections | Search/filter pages, listings refinement |

---

### Section (4) — new category

Content blocks that live inside a Layout's `children`. They know nothing about their containing column structure — always 100% width of container.

| File | Label | Use case |
|---|---|---|
| `section/SectionList.tsx` | Vertical list — label / description / meta rows + optional action | Feature lists, activity feeds, permissions |
| `section/SectionGrid.tsx` | Responsive column grid wrapper, accepts children | Card grids, icon-feature sections, pricing tiers |
| `section/SectionBanner.tsx` | Full-width callout — label + description + optional CTA, bordered | Upsell prompts, info callouts, onboarding steps |
| `section/SectionStats.tsx` | KPI row — renders 3-4 CardC side-by-side | Dashboard metric bars at top of analytics screens |

SectionList props:
```ts
type SectionListProps = {
  title?: string
  items: ListItem[]
  emptyState?: { heading: string; subtext?: string }
}
```

SectionGrid props:
```ts
type SectionGridProps = {
  columns?: 2 | 3 | 4
  children: ReactNode
}
```

---

### Modal (2) — new category

| File | Label | Use case |
|---|---|---|
| `modal/ModalA.tsx` | Confirmation dialog — title, description, cancel + confirm | Delete confirmation, destructive action gates |
| `modal/ModalB.tsx` | Content modal — title, scrollable children, close button | Detail views, form-in-modal, terms of service |

ModalA opens as fixed overlay, no animation except opacity toggle (functional state — permitted).

---

### Pagination (1) — new category

| File | Label | Use case |
|---|---|---|
| `pagination/Pagination.tsx` | Prev / next + page number buttons | Table pagination, search results paging |

```ts
type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}
```

---

## New Folders Required

The PRD folder structure needs three additions:

```
src/components/variants/section/
src/components/variants/modal/
src/components/variants/pagination/
```

---

## Screen Pattern Reference

12 common SaaS patterns achievable by composing the variants above.

| Screen | Layout | Nav | Sidebar | Main content |
|---|---|---|---|---|
| Sign-in | LayoutCentered | — | — | FormA (email + password) |
| Sign-up / onboarding step | LayoutCentered | — | — | FormA + FlowProgress |
| Marketing landing | LayoutFull | NavA | — | HeroB + SectionGrid(CardA×3) + SectionBanner |
| SaaS dashboard | LayoutDashboard | NavB | SidebarA | SectionStats + TableA |
| Admin data list | LayoutDashboard | NavB | SidebarA | TableB + Pagination |
| Settings | LayoutSidebar | NavA | SidebarB | FormB |
| User profile | LayoutSidebar | NavB | SidebarB | Avatar + FormA |
| Product detail | LayoutFull | NavA | — | HeroC + SectionList + SectionBanner |
| Search / listings | LayoutSidebar | NavA | SidebarC | CardB grid + Pagination |
| Analytics report | LayoutDashboard | NavB | SidebarA | SectionStats + TableC |
| Activity feed | LayoutDashboard | NavB | SidebarA | SectionList |
| Confirmation / success | LayoutCentered | — | — | SectionBanner + Button |

---

## Counts

**UI Atoms (26 files)**

| Group | Files | Count |
|---|---|---|
| Foundation | types, Button, TextLink, Label, Divider, IconPlaceholder | 6 |
| Form controls | Input, Textarea, Select, Checkbox, Radio, Toggle, NumberInput, FileUpload | 8 |
| Display | Badge, Tag, Avatar, Alert, ProgressBar, Skeleton, Tooltip, EmptyState, Spinner, ProtoImage | 10 |
| Navigation & structure | Tabs, Breadcrumb, Dropdown, PageHeader | 4 |

**Variants (29 files)**

| Category | Count |
|---|---|
| Nav | 3 |
| Layout | 4 |
| Hero | 3 |
| Card | 3 |
| Form | 3 |
| Table | 3 |
| Sidebar | 3 |
| Section | 4 |
| Modal | 2 |
| Pagination | 1 |
| **Total** | **29** |
