-- SQL Schema & Seed Script for Supabase PostgreSQL
-- Copy and run this script inside your Supabase project's SQL Editor.

-- 1. Create Menu Items Table
CREATE TABLE IF NOT EXISTS menu_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  description TEXT,
  image_url TEXT,
  in_stock_count INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  tag TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  order_num TEXT NOT NULL,
  table_or_type TEXT NOT NULL,
  title TEXT NOT NULL,
  details TEXT,
  time_ago TEXT DEFAULT 'Just now',
  priority TEXT DEFAULT 'normal',
  stage TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Sales Log Table (For AI Demand Forecasting)
CREATE TABLE IF NOT EXISTS sales_log (
  id TEXT PRIMARY KEY,
  menu_item_id TEXT REFERENCES menu_items(id) ON DELETE CASCADE,
  menu_item_title TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  date DATE NOT NULL,
  day_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Enable Row Level Security (RLS) policies (Optional, or toggle off in Supabase dashboard)
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_log ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read and authenticated/service-role write access for demo simplicity
CREATE POLICY "Allow public read access on menu" ON menu_items FOR SELECT USING (true);
CREATE POLICY "Allow write access on menu" ON menu_items FOR ALL USING (true);

CREATE POLICY "Allow public read access on orders" ON orders FOR SELECT USING (true);
CREATE POLICY "Allow write access on orders" ON orders FOR ALL USING (true);

CREATE POLICY "Allow public read access on sales_log" ON sales_log FOR SELECT USING (true);
CREATE POLICY "Allow write access on sales_log" ON sales_log FOR ALL USING (true);

-- 5. Seed Menu Items
INSERT INTO menu_items (id, title, category, price, description, image_url, in_stock_count, is_available, tag)
VALUES
  ('mi-1', 'Signature Wagyu Fillet', 'mains', 2450.00, 'A7 Grade wagyu, aged 28 days, served with organic heirloom vegetables and red wine reduction.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-_pvr7U2jcrnl-l9ILqyMXWM7DWjyTHXixY6VIk3d-QvLcpFfANZ48cuM-NY2oTYHhGYxoCkwpoTYKxBbwxg6CeJMkRNOIb_2z8MK5oaQ-_EJww4q-_PHM0he-x4yHjAgPVafhoHyOLM48DhfRfN_gntisjx5X5NOjrDbFhtYhRo88QiHPuc0tRM4rPUtQPUwO2EP_GTxWDNYbIolJbR2o5YcUg1Bf6pTW1y_2tZMoGVfa0MdtPfVblsAjIhQblhal6LacMWmERya', 42, TRUE, 'Main'),
  ('mi-2', 'Lobster Thermidor', 'seafood', 2850.00, 'Classic French preparation with brandy-infused béchamel, Gruyère cheese, and fresh tarragon.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0DNNV1apnk7GM3QTgxGtxzjtnBz_nDFfVUbawxyIookxWHUCPrK9XkdTNc2E1UHLz8Axci_-AwoqHzHEwDY9LS0-GTNltFWfuXIoYzLID-pBOy-BgC2sTraVc49OGvWPVwnu7A65ASeHY4ykiiuauRyH9cLBPeRmro0mv2vyA81_neXpihh--vBJz6ggNzyjlxxZnHVU4XK1Koh_f6glggDyWKHZmAHB4SJBbz3P3jaagL_ub2tv_hyVa0YnL896aVEzJlPb3H4pg', 8, TRUE, 'Low Stock'),
  ('mi-3', 'Valrhona Lava Cake', 'desserts', 450.00, 'Warm 70% dark chocolate center, served with Madagascan vanilla bean gelato and gold leaf.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCu67u-UVBOdd0sMoeBzsBsEHLeb8Dk4c_ch23u6on_6Rs8mv55PP5qVF6daPkhKC0BPf-_XYTm1PM3cbHvqgPX9hhvgf0xgbPH1PKx-3ifmO5LS_KSEVU-8SXPW5ErthUyci-8b3fh5AEruGVxFmCcgImyYQbu3t9KslUa3NPXJKQnzkisRw9_GLiLEsbR3VjI-F_CjTZb7BFXRUrUtcTuY8bNKAgZ1yxszN2yYiQMXdcJuQzaXJuYwdVRZBZX_0d0RmkvykkQw5RD', 0, FALSE, 'Inactive'),
  ('mi-4', 'Mediterranean Mezze', 'starters', 480.00, 'Roasted garlic hummus, muhammara, cucumber tzatziki, and warm hand-made pita bread.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuALxiuLsyEsYleYI_sM8aPrYzpJnhvdDHIOfGt7tPGeE4Hp5A7zivbRwTIMF5ol2SnHvNDXXg3npdJIxrwCGHl_vqhtwDxZbQRZBBLPqAs0o9Qmr7dcOQxWwRv-Wb1CzQbzSmL6IO-3Uh_ERk0f5oP5sCNIJvwCQVxhwhBZyk9WhYz5Lbh6N2AelXyrokv6dDxi4cmQ0rRJHJah6lbXSrcOjbN6IQepWL1UT1YCf-cRdsgVkW1tyw074mZtWqmojuuDRrErktxQgMlI', 25, TRUE, 'Vegetarian'),
  ('mi-5', 'Pan-Seared Scallops', 'seafood', 890.00, 'U10 scallops, sweet pea emulsion, crispy guanciale, and citrus-infused fennel salad.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQfmmYz2kd5HSmwYoerANoJUu_mlwu9xG5MZX2xAAiaX7uuQaiC8LDKt_k5KVVGoaXSV1GYOXtKEQetIVISyteyviUCJima1Pm97cLH_eKajfFukpUT53TlGyh0D-ul-5kGmDILOTynLIt9n0tFrtT3EKdTQ4iQz3qB4bwIJMdGvBLiw3Y6ARO0GnA0ZCxZ0PjXAbHTTeN2cIH5d-1f5uLLSK_iur22IElL0XTt_fH9uSUOlpEpg4j038APe1pVF3Hf8XDAkccfHAN', 18, TRUE, 'Seafood'),
  ('mi-6', 'Botanical Garden', 'drinks', 650.00, 'Small-batch gin, elderflower liqueur, fresh pressed grapefruit, and rosemary smoke.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDs5b1KYnCH3kE2BvdTGc6MnhqHoisSqtei8wlha9KsowaIhFKGRCR98tq9zodmYySBRfSXTQ-SwCl7qbU7ttW0hzrj1zAEx_JvZIiAlyL5XOi3AlPJ_iCFTRRb_5bhqDUDSeBabl-WNFPprwQXlActKYtvh1I1ePSKJ4r_cJsnHRifugOSXSspxRTt__5WftvNPrkf_WoEF2X12Kcu4EEemqabi1OqzNnpIxD5CSv5tVjwukY3B2Q4n8JzUDpUADOzyECpYThcKvEc', 50, TRUE, 'Cocktail'),
  ('mi-7', 'The Heritage Wagyu Burger', 'mains', 780.00, 'Grass-fed wagyu beef, 24-month aged gruyère, truffle aioli, and caramelized onions on a house-made brioche bun.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDApjsYEg0jUhpHEmN74jzK74vtuaos9f2dJgAYtB5S50rh_mJTw7AomvITmIG6ZX0DOzs0q0ZxSET-MGmn_kytSC4dL9I-8CeEAxpPZydOkMiHJ9YnqlTPm87LRsrh1EoNc-vQSDJxFTneKmmaubtC_Vf3bbN48F7zLJtiOCOPi8YDWcrom-9hZgqhmkoI8vti0QubQGY6qlUB2AbkHZItVaFtZnj6EFmB2Gt2509J35v2jebWGCnuQDF-Y7HEdxwPLsn1-BvOWJI2', 30, TRUE, 'Chef Special'),
  ('mi-8', 'Summer Harvest Salad', 'starters', 420.00, 'Vibrant garden salad with edible flowers, blood orange segments, and aged balsamic glaze.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVpnhRXRv6_IKu1ocJ2fi0dO22RMLT1DiFuysSc_SEIBa5qb7aiXfwERRQcnxLZ83ggFH5JbMWSTeZRrR8QqDEuECWUgX9jr3kGUkQyzSMsW-uQEmjDBsYQP32iq99lMw8fi1aLkrkUsnJPB25GQrlPTPy9vVrLhMdrNrlftN0xjeUghkIMcSuD5YcfiejPw1LcXo4mBlKg8Tl_VjFpfTj6aLrTf0GjccMujtYmKxkhppyT-o_WErNmNfEFMfy3nVWqjnaoQ2iJehd', 22, TRUE, 'Vegetarian')
ON CONFLICT (id) DO UPDATE 
SET title = EXCLUDED.title, price = EXCLUDED.price, in_stock_count = EXCLUDED.in_stock_count;

-- 6. Seed Historical Sales Log (Varied 14 Days data for AI Forecasting)
-- Seeding Wagyu Fillet (mi-1), Lobster (mi-2), Scallops (mi-5), Botanical Garden (mi-6), Wagyu Burger (mi-7), Summer Salad (mi-8)
INSERT INTO sales_log (id, menu_item_id, menu_item_title, quantity, date, day_name)
VALUES
  ('sale-mi1-1', 'mi-1', 'Signature Wagyu Fillet', 18, CURRENT_DATE - INTERVAL '1 day', 'Saturday'),
  ('sale-mi1-2', 'mi-1', 'Signature Wagyu Fillet', 15, CURRENT_DATE - INTERVAL '2 days', 'Friday'),
  ('sale-mi1-3', 'mi-1', 'Signature Wagyu Fillet', 11, CURRENT_DATE - INTERVAL '3 days', 'Thursday'),
  ('sale-mi1-4', 'mi-1', 'Signature Wagyu Fillet', 9, CURRENT_DATE - INTERVAL '4 days', 'Wednesday'),
  ('sale-mi1-5', 'mi-1', 'Signature Wagyu Fillet', 8, CURRENT_DATE - INTERVAL '5 days', 'Tuesday'),
  ('sale-mi1-6', 'mi-1', 'Signature Wagyu Fillet', 7, CURRENT_DATE - INTERVAL '6 days', 'Monday'),
  ('sale-mi1-7', 'mi-1', 'Signature Wagyu Fillet', 12, CURRENT_DATE - INTERVAL '7 days', 'Sunday'),
  ('sale-mi1-8', 'mi-1', 'Signature Wagyu Fillet', 16, CURRENT_DATE - INTERVAL '8 days', 'Saturday'),
  ('sale-mi1-9', 'mi-1', 'Signature Wagyu Fillet', 14, CURRENT_DATE - INTERVAL '9 days', 'Friday'),
  ('sale-mi1-10', 'mi-1', 'Signature Wagyu Fillet', 10, CURRENT_DATE - INTERVAL '10 days', 'Thursday'),
  
  ('sale-mi2-1', 'mi-2', 'Lobster Thermidor', 14, CURRENT_DATE - INTERVAL '1 day', 'Saturday'),
  ('sale-mi2-2', 'mi-2', 'Lobster Thermidor', 12, CURRENT_DATE - INTERVAL '2 days', 'Friday'),
  ('sale-mi2-3', 'mi-2', 'Lobster Thermidor', 8, CURRENT_DATE - INTERVAL '3 days', 'Thursday'),
  ('sale-mi2-4', 'mi-2', 'Lobster Thermidor', 6, CURRENT_DATE - INTERVAL '4 days', 'Wednesday'),
  ('sale-mi2-5', 'mi-2', 'Lobster Thermidor', 5, CURRENT_DATE - INTERVAL '5 days', 'Tuesday'),
  ('sale-mi2-6', 'mi-2', 'Lobster Thermidor', 4, CURRENT_DATE - INTERVAL '6 days', 'Monday'),
  ('sale-mi2-7', 'mi-2', 'Lobster Thermidor', 10, CURRENT_DATE - INTERVAL '7 days', 'Sunday'),
  ('sale-mi2-8', 'mi-2', 'Lobster Thermidor', 13, CURRENT_DATE - INTERVAL '8 days', 'Saturday'),
  ('sale-mi2-9', 'mi-2', 'Lobster Thermidor', 11, CURRENT_DATE - INTERVAL '9 days', 'Friday'),
  ('sale-mi2-10', 'mi-2', 'Lobster Thermidor', 7, CURRENT_DATE - INTERVAL '10 days', 'Thursday'),
  
  ('sale-mi8-1', 'mi-8', 'Summer Harvest Salad', 4, CURRENT_DATE - INTERVAL '1 day', 'Saturday'),
  ('sale-mi8-2', 'mi-8', 'Summer Harvest Salad', 5, CURRENT_DATE - INTERVAL '2 days', 'Friday'),
  ('sale-mi8-3', 'mi-8', 'Summer Harvest Salad', 6, CURRENT_DATE - INTERVAL '3 days', 'Thursday'),
  ('sale-mi8-4', 'mi-8', 'Summer Harvest Salad', 8, CURRENT_DATE - INTERVAL '4 days', 'Wednesday'),
  ('sale-mi8-5', 'mi-8', 'Summer Harvest Salad', 10, CURRENT_DATE - INTERVAL '5 days', 'Tuesday'),
  ('sale-mi8-6', 'mi-8', 'Summer Harvest Salad', 11, CURRENT_DATE - INTERVAL '6 days', 'Monday'),
  ('sale-mi8-7', 'mi-8', 'Summer Harvest Salad', 12, CURRENT_DATE - INTERVAL '7 days', 'Sunday'),
  ('sale-mi8-8', 'mi-8', 'Summer Harvest Salad', 13, CURRENT_DATE - INTERVAL '8 days', 'Saturday'),
  ('sale-mi8-9', 'mi-8', 'Summer Harvest Salad', 14, CURRENT_DATE - INTERVAL '9 days', 'Friday'),
  ('sale-mi8-10', 'mi-8', 'Summer Harvest Salad', 16, CURRENT_DATE - INTERVAL '10 days', 'Thursday')
ON CONFLICT (id) DO NOTHING;
