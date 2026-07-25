# Security & Access Document
## MenuSync — Smart Restaurant Management System

---

## 1. Authentication
- **Email & Password with OTP verification** via Supabase Auth (magic link / OTP email flow)
- **Google OAuth** via Supabase social login provider
- Session tokens (JWT) managed by Supabase, stored as httpOnly cookies where possible via `@supabase/ssr`

## 2. Roles & Access Control
| Role | Access |
|---|---|
| Customer | Browse menu, place own orders, view own order status |
| Staff | View all orders, update order status, toggle item availability, view table status |
| Admin | All staff permissions + view sales analytics + AI insights dashboard |

Role is stored on the `profiles` table and checked both client-side (route guarding) and server-side (API route validation) — **never trust client-side role checks alone**.

## 3. Row-Level Security (RLS) — Supabase Postgres
RLS policies enforced at the database level so even a compromised API key can't bypass access rules:

```sql
-- Customers can only see their own orders
create policy "customers view own orders"
on orders for select
using (auth.uid() = customer_id or exists (
  select 1 from profiles where id = auth.uid() and role in ('staff','admin')
));

-- Only staff/admin can update order status
create policy "staff update orders"
on orders for update
using (exists (
  select 1 from profiles where id = auth.uid() and role in ('staff','admin')
));

-- Only staff/admin can modify menu items
create policy "staff modify menu"
on menu_items for update
using (exists (
  select 1 from profiles where id = auth.uid() and role in ('staff','admin')
));
```

## 4. API Route Protection
- Every API route validates the Supabase session server-side before processing
- Role checks duplicated server-side (not just relying on RLS) as defense-in-depth
- Rate limiting on order creation endpoint to prevent spam/abuse (basic in-memory or Vercel Edge Config for MVP)

## 5. Data Protection
- No sensitive payment data stored (out of scope — no payment gateway in MVP)
- Environment variables (`SUPABASE_ANON_KEY`, `GEMINI_API_KEY`) stored in Vercel environment settings, never committed to GitHub
- `.env.local` included in `.gitignore`

## 6. Input Validation
- All API routes validate request payloads (e.g., using `zod`) before touching the database
- Menu item availability changes and order creation validated against current DB state to prevent race conditions (e.g., ordering an item that just went unavailable)

## 7. Known Limitations (MVP Scope)
- No formal penetration testing performed (hackathon timeline)
- No multi-factor auth beyond OTP/OAuth
- No audit logging for staff actions (would be a natural post-MVP addition)
