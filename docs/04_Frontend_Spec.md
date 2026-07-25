# Frontend Specification Document
## MenuSync — Smart Restaurant Management System

---

## 1. Design Principles
- Clean, modern, minimal — no restaurant-app clichés (avoid generic templates)
- Instant feedback: every state change (availability toggle, order status) should reflect in the UI within ~1 second via Realtime, no manual refresh
- Mobile-first for customer views (most customers will view menu on phone at table); desktop-first for staff dashboard (typically used on a tablet/POS screen)

## 2. Pages & Components

### 2.1 Customer — `/menu`
- **MenuCard**: item image, name, price, availability badge (green "Available" / red "Out for today")
- Category filter tabs (Starters, Mains, Desserts, Drinks)
- Add-to-order flow: quantity selector, running cart total
- "Place Order" CTA fixed at bottom (mobile) / sidebar (desktop)

### 2.2 Customer — `/orders/[id]`
- **OrderStatusBadge**: visual stepper — Placed → Cooking → Ready → Served
- Live updates via Supabase Realtime subscription (no polling)
- Estimated time remaining (simple heuristic initially, AI-enhanced later if time allows)

### 2.3 Auth — `/auth/login`
- Toggle between Email/OTP and "Continue with Google"
- Minimal single-column form, no distractions

### 2.4 Staff — `/dashboard` (Kitchen Queue)
- Kanban-style board: **Placed | Cooking | Ready | Served**
- Drag or single-tap to move order between statuses
- Each card shows table number, items, quantities, time since placed

### 2.5 Staff — `/dashboard/menu`
- List of all menu items with a single-tap availability toggle
- Visual indicator for items flagged by AI as "at risk of running out"

### 2.6 Staff — `/dashboard/tables`
- **TableCard** grid: table number, status (Free/Occupied/Cleaning), capacity
- Tap to cycle status

### 2.7 Admin — `/dashboard/insights`
- AI stock-out prediction cards: item name, risk level (Low/Medium/High), plain-language reason
- Simple sales chart (items sold today/this week)

## 3. Component Library
- TailwindCSS for styling (utility-first, fast to iterate solo)
- Reusable components: `MenuCard`, `OrderStatusBadge`, `TableCard`, `RoleGuard` (wraps pages requiring staff/admin role)
- Icons: `lucide-react`

## 4. State Management
- Local component state (`useState`) for UI interactions
- Supabase client subscriptions for real-time data (orders, menu availability)
- No heavy global state library needed at this scope — avoid over-engineering solo

## 5. Responsive Behavior
| Breakpoint | Customer Menu | Staff Dashboard |
|---|---|---|
| Mobile (<640px) | Primary target, single column | Simplified card list |
| Tablet (640–1024px) | Two-column grid | Primary target for staff use |
| Desktop (>1024px) | Two/three-column grid | Full kanban + sidebar nav |

## 6. Accessibility Notes
- Color is never the only signal (availability badge also uses text, not just green/red)
- Sufficient contrast ratios, tap targets ≥44px for staff dashboard (used on shift, often quickly)

## 7. Loading & Error States
- Skeleton loaders for menu/order fetches
- Toast notifications for order placed / status updated / availability changed
- Graceful fallback if Realtime connection drops (poll every 10s as backup)
