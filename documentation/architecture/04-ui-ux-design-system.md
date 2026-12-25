# UI/UX Design System — Hari Holiday Home

## 1. Brand & Aesthetic Direction

- **Personality:** Warm, trustworthy, aspirational Indian & international luxury hospitality. Clean editorial layouts paired with rich destination photography, clear pricing transparency, and effortless enquiry/booking flows.
- **Visual Language:** High-contrast typography, generous whitespace, subtle glassmorphic search bar over cinematic hero imagery, card-based discovery, and crisp operational tables in CRM/Admin views.

---

## 2. Color Palette

### Primary & Accent
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--brand-primary` | `#0F4C5C` (Deep Coastal Teal) | Primary CTAs, active nav states, headers, trust badges |
| `--brand-primary-hover` | `#0A3642` | Hover/pressed state for primary buttons |
| `--brand-accent` | `#D97706` (Warm Saffron Gold) | Highlight tags, featured badges, secondary accents |
| `--brand-accent-soft` | `#FEF3C7` | Soft badge backgrounds, informational highlights |

### Neutrals & Surfaces
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#FAF9F6` (Warm Alabaster) | Public page background |
| `--bg-surface` | `#FFFFFF` | Cards, modals, CRM panels |
| `--bg-subtle` | `#F1F5F9` | Table headers, secondary containers |
| `--text-primary` | `#0F172A` | Headings & primary body copy |
| `--text-secondary` | `#475569` | Captions, metadata, helper text |
| `--border-default` | `#E2E8F0` | Card borders, dividers, inputs |

### Semantic Status Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--status-success` | `#15803D` | Confirmed bookings, verified payments |
| `--status-warning` | `#B45309` | Pending supplier confirmation, payment due |
| `--status-danger` | `#B91C1C` | Cancellations, failed payments, errors |
| `--status-info` | `#1D4ED8` | New enquiries, quote sent, informational |

---

## 3. Typography

- **Display / Headings:** `Plus Jakarta Sans` (Weights: 600, 700) — modern, geometric, high legibility for destination titles and hero headlines.
- **Body / UI:** `Inter` (Weights: 400, 500, 600) — clean readability for itineraries, forms, tables, and portals.
- **Monospace (Refs/IDs):** `JetBrains Mono` — booking references (`HHH-2026-000001`), quote IDs, invoice numbers.

### Type Scale
- `H1 (Hero)`: `clamp(2.25rem, 4vw, 3.75rem)` / `line-height: 1.1`
- `H2 (Section)`: `clamp(1.75rem, 2.5vw, 2.25rem)` / `line-height: 1.2`
- `H3 (Card Title)`: `1.25rem` / `line-height: 1.35`
- `Body`: `1rem` (16px) / `line-height: 1.6`
- `Small / Meta`: `0.875rem` (14px) / `line-height: 1.4`

---

## 4. Layout, Grid & Spacing

- **Container Max Width:** `1280px` (public site), `1440px` / fluid (CRM & Admin dashboards).
- **Spacing Scale:** 4px base (`4, 8, 12, 16, 24, 32, 48, 64, 96`).
- **Breakpoints:**
  - `sm`: `640px` (Mobile landscape)
  - `md`: `768px` (Tablet)
  - `lg`: `1024px` (Desktop)
  - `xl`: `1280px` (Wide desktop)
- **Border Radius:** `12px` for cards, `8px` for buttons/inputs, `9999px` for pills/status badges.

---

## 5. Core Component Patterns

1. **Responsive Navbar:** Sticky top bar (`72px`), logo left, dropdown menus center (`Destinations`, `Packages`, `Villas & Stays`, `Cruises`, `About Us`, `Contact`), `My Trips / Login` + `Book Now` CTA right. Mobile: slide-over drawer with accordion menus.
2. **Hero & Travel Search Panel:** Full-bleed scenic hero with dark gradient scrim (`rgba(15,23,42,0.55)`), headline + 3 CTAs, and floating search bar (Destination, Departure, Dates, Travellers, Category).
3. **Product Cards (Destination / Package / Villa):** 16:10 image with lazy loading, category pill, title, location, duration/capacity metadata, explicit price unit badge (or `"Draft / Quote on Request"` when unverified), and dual actions (`View Details`, `Request Quote`).
4. **Booking Status Stepper:** Visual horizontal/vertical progress indicator mapping the 24-state lifecycle into clear customer-friendly milestones (`Enquiry` → `Quotation` → `Payment` → `Supplier Confirmation` → `Confirmed` → `Completed`).
5. **CRM & Admin Shell:** Collapsible left sidebar (`240px`), top utility bar (global search, notifications, user role badge), KPI stat cards, and TanStack-style filterable data tables with slide-over detail drawers.
6. **Accessibility (WCAG 2.2 AA):** Minimum 4.5:1 text contrast, visible focus rings (`2px solid #0F4C5C`), semantic landmarks, keyboard-navigable dropdowns/modals, and descriptive `alt` text on all Media Library assets.
