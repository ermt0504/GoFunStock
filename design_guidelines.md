# Go&Fun B2B Platform - Design Guidelines

## Design Approach

**Selected Approach:** Design System (DaisyUI + Productivity-Focused)

**Justification:** This is a utility-focused B2B application for inventory and logistics management. Drawing inspiration from modern SaaS dashboards like Linear, Notion, and Shopify Admin, prioritizing clarity, efficiency, and data organization over visual flair.

**Key Principles:**
- Information density without clutter
- Scannable data tables and forms
- Clear role-based navigation hierarchy
- Mobile-responsive for driver webapp

---

## Typography Hierarchy

**Font System:** Inter or DM Sans via Google Fonts (clean, highly legible for data)

**Scale:**
- Page Titles: text-3xl font-bold
- Section Headers: text-xl font-semibold
- Card/Widget Titles: text-lg font-medium
- Body Text: text-base font-normal
- Labels/Captions: text-sm font-medium
- Metadata/Timestamps: text-xs text-base-content/60

**Hierarchy Notes:**
- Use font-semibold for actionable items (buttons, links, CTAs)
- Maintain consistent letter-spacing for readability in dense tables
- Apply text-base-content/60 for secondary information

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing (form inputs, labels): gap-2, p-2
- Component padding: p-4, p-6
- Section spacing: mb-8, py-8
- Page margins: p-6 to p-12

**Layout Structure:**

**Internal App (/app):**
- Fixed sidebar (w-64) with role-based menu
- Top navbar (h-16) with search, notifications, user menu
- Main content area with max-w-7xl container
- Responsive: sidebar collapses to drawer on mobile

**Client Validation (/client/:token):**
- Centered card layout (max-w-2xl mx-auto)
- Clean, minimal interface for order confirmation
- Large, clear CTA buttons

**Driver WebApp (/driver/:token):**
- Bottom navigation bar for mobile-first
- Full-width map view with floating action cards
- Swipeable delivery cards with key info
- Large touch targets (min-h-14 for buttons)

---

## Component Library

**Navigation:**
- Sidebar: DaisyUI menu with nested items, icons from Heroicons
- Breadcrumbs: Show hierarchy (Dashboard > Commandes > Détails)
- Tabs: For multi-section pages (Infos, Historique, Documents)

**Data Display:**
- Tables: DaisyUI table with zebra striping, sortable headers
- Stats Cards: Grid of stats with icon, value, label, trend indicator
- Status Badges: DaisyUI badge (success/warning/error for order states)
- Timeline: Vertical timeline for order tracking/history

**Forms:**
- Form Groups: Label above input, helper text below
- Inputs: DaisyUI input, select, textarea with consistent sizing
- Date/Time Pickers: Native inputs styled with DaisyUI
- File Upload: Drag-drop zone with preview

**Actions:**
- Primary Buttons: DaisyUI btn-primary (prominent actions)
- Secondary Buttons: btn-ghost or btn-outline
- Icon Buttons: Square buttons (btn-square) for compact actions
- Floating Action Button: Fixed bottom-right for driver webapp

**Overlays:**
- Modals: DaisyUI modal for forms, confirmations
- Toasts: Top-right notifications with auto-dismiss
- Dropdowns: DaisyUI dropdown for actions menus

---

## Role-Specific Layouts

**Admin Dashboard:**
- 4-column stats grid at top (Commandes, Stock, Livraisons, CA)
- Charts row (2 columns: line chart + donut chart)
- Recent activity table below
- Quick actions sidebar on right

**Commercial Interface:**
- Client list with search/filters (left panel, w-80)
- Order details/form (main area)
- Floating "Nouvelle Commande" button

**Warehouse Manager:**
- Stock table as primary view (full width)
- Filter bar with search, category, stock level selectors
- Bulk action toolbar when items selected

**Client Validation:**
- Order summary card with product list
- Delivery details card
- Large "Valider la commande" button (btn-lg w-full)

**Driver WebApp:**
- Map view occupying 60% viewport height
- Delivery cards in scrollable list below
- Bottom nav: Missions, Historique, Profil
- Swipe-to-complete gesture on delivery cards

---

## Images

**No Hero Images:** This is a productivity tool, not a marketing site. Images used sparingly:
- Empty states: Friendly illustrations when no data (undraw.co style)
- Product thumbnails: In order lists/details (64x64 to 96x96)
- User avatars: Small circles in navbar/comments (40x40)
- Brand logo: In sidebar header (simplified Go&Fun mark)

---

## Animations

**Minimal, Purposeful:**
- Page transitions: None (instant navigation for efficiency)
- Loading states: DaisyUI loading spinner on buttons/cards
- Success feedback: Brief scale animation on action completion
- Hover states: Subtle brightness change on interactive elements