# Feature Ticket List
## MenuSync — Smart Restaurant Management System
Format: `[Level] TICKET-ID: Title — Description (Est.)`

---

## Day 1 — Setup + Bronze/Silver

- **[Setup] T-001**: Initialize Next.js project, Tailwind, GitHub repo, Vercel project — (30 min)
- **[Setup] T-002**: Set up Supabase project, run schema SQL, enable Realtime on `orders` & `menu_items` — (45 min)
- **[Bronze] T-003**: Build base layout, nav, theme (customer + staff shells) — (1 hr)
- **[Silver] T-004**: Implement Supabase Auth — Email/OTP flow — (1.5 hr)
- **[Silver] T-005**: Implement Google OAuth login — (45 min)
- **[Silver] T-006**: Create `profiles` table trigger to auto-assign role on signup; build `RoleGuard` wrapper — (1 hr)
- **[Silver] T-007**: Build `/menu` page — fetch + display menu items with availability badges — (1.5 hr)
- **[Silver] T-008**: Build category filter + cart/quantity selector UI — (1 hr)

## Day 2 — Core Loop + Gold

- **[Silver] T-009**: `POST /api/orders` — order creation with validation against availability — (1.5 hr)
- **[Silver] T-010**: Build `/orders/[id]` live order tracking page with Realtime subscription — (1.5 hr)
- **[Silver] T-011**: Order status stepper component (`OrderStatusBadge`) — (45 min)
- **[Gold] T-012**: Build `/dashboard` kitchen queue — kanban view of orders by status — (2 hr)
- **[Gold] T-013**: `PATCH /api/orders/:id` — staff order status update endpoint — (45 min)
- **[Gold] T-014**: Build `/dashboard/menu` — staff availability toggle UI + `PATCH /api/menu/:id` — (1.5 hr)
- **[Gold] T-015**: Build `/dashboard/tables` — table status board (`TableCard`) — (1.5 hr)
- **[Gold] T-016**: Basic sales overview widget (today's order count/revenue) — (1 hr)

## Day 3 — Platinum + Polish + Submission

- **[Platinum] T-017**: Seed realistic `sales_log` demo data (last 14 days, varied by item/day) — (45 min)
- **[Platinum] T-018**: Build `/api/forecast` — Gemini API call with structured JSON prompt for stock-out risk — (2 hr)
- **[Platinum] T-019**: Build `/dashboard/insights` — render AI risk cards + surface "at risk" badges on menu toggle page — (1.5 hr)
- **[Polish] T-020**: Loading skeletons, toast notifications, empty states — (1 hr)
- **[Polish] T-021**: Mobile responsiveness pass on customer menu — (1 hr)
- **[Polish] T-022**: RLS policies applied + tested (customer can't see others' orders, only staff can update) — (1 hr)
- **[Submission] T-023**: Write README (team name, tech stack, user stories completed, AI usage, hosted link) — (30 min)
- **[Submission] T-024**: Final deploy check — public repo, live app link working end-to-end — (30 min)
- **[Submission] T-025**: Fill given PPT template, export to PDF — (45 min)

## Bonus (if time remains)
- **[Bonus] T-026**: Personalized menu recommendations based on past orders
- **[Bonus] T-027**: Simple "estimated wait time" heuristic on table board
- **[Bonus] T-028**: Staff push notification (browser) when a new order comes in
