# Technical Architecture Document
## MenuSync — Smart Restaurant Management System

---

## 1. Architecture Overview

```
┌─────────────────┐        ┌──────────────────┐       ┌─────────────────┐
│   Next.js App    │◄──────►│  Supabase (BaaS)  │◄─────►│  Gemini API      │
│  (Frontend + API │  REST/  │  - Postgres DB    │  API   │  (Forecasting /  │
│   Routes)         │ Realtime│  - Auth           │  call  │   AI insights)   │
└─────────────────┘        │  - Realtime         │       └─────────────────┘
         │                  │  - Storage (images)│
         │                  └──────────────────┘
         ▼
   Deployed on Vercel
```

## 2. Tech Stack
| Layer | Choice | Reason |
|---|---|---|
| Frontend | Next.js 14 (App Router) + TailwindCSS | Fast to build, SSR + client components, matches suggested stack |
| Backend | Next.js API Routes (Node.js) | No separate server needed, simplifies solo deployment |
| Database | Supabase (PostgreSQL) | Managed Postgres + built-in Auth + Realtime, huge time saver solo |
| Auth | Supabase Auth (Email/OTP + Google OAuth) | Native support, avoids building OTP infra from scratch |
| Realtime | Supabase Realtime (Postgres change subscriptions) | Live order status & menu availability without custom websockets |
| AI | Gemini API | Stock-out forecasting & natural language insights |
| Deployment | Vercel (frontend + API), Supabase Cloud (DB) | One-click deploy, matches MediFlow/SafeSpace precedent |
| Version Control | GitHub (public repo) | Meaningful commit history required by submission rules |

## 3. Data Flow

**Order Placement Flow:**
1. Customer submits order → `POST /api/orders`
2. API route validates items are `is_available = true`, inserts into `orders` + `order_items`
3. Supabase Realtime pushes change → staff dashboard updates instantly
4. Staff updates order status → Realtime pushes update back to customer's order tracking page

**Availability Toggle Flow:**
1. Staff toggles item off → `PATCH /api/menu/:id`
2. `menu_items.is_available` updated
3. Realtime subscription updates customer menu view live (no refresh)

**AI Forecast Flow:**
1. Nightly/on-demand job aggregates `sales_log` by item + day-of-week
2. Data sent to Gemini API with a structured prompt requesting JSON output: `{item, risk_level, reason}`
3. Result rendered on staff `insights` dashboard

## 4. Component Breakdown

**Frontend Routes:**
- `/menu` — customer menu view
- `/orders/[id]` — live order tracking
- `/auth/login` — auth flow
- `/dashboard` — staff order queue (kitchen display)
- `/dashboard/tables` — table status board
- `/dashboard/insights` — AI stock-out alerts

**API Routes:**
- `POST /api/orders` — create order
- `PATCH /api/orders/:id` — update order status
- `GET/PATCH /api/menu` — fetch/update menu items
- `GET /api/forecast` — trigger/fetch AI predictions

## 5. Database Schema
See `restaurant_tables`, `menu_items`, `orders`, `order_items`, `profiles`, `sales_log` — full SQL provided separately in project setup. Realtime enabled on `orders` and `menu_items`.

## 6. Scalability Notes (for judging criteria)
- Stateless API routes on Vercel scale horizontally by default
- Supabase Postgres can be upgraded to dedicated compute if load increases
- Realtime subscriptions scoped per-table to avoid unnecessary broadcast overhead
- Multi-restaurant support would require adding a `restaurant_id` foreign key across all tables (not in MVP scope, but architecture allows it)

## 7. Deployment Pipeline
1. Push to `main` on GitHub
2. Vercel auto-deploys frontend + API routes
3. Supabase migrations run via SQL editor or CLI (`supabase db push`)
4. Environment variables (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `GEMINI_API_KEY`) set in Vercel dashboard
