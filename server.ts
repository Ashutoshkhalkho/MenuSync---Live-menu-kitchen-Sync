import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enable JSON middleware
app.use(express.json());

// Initialize Google Gen AI client
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

if (supabase) {
  console.log('Supabase client initialized successfully.');
} else {
  console.log('Supabase credentials missing. Falling back to in-memory database.');
}

// Initial mock data matching src/data/mockData.ts for fallback and simulation
let menuItems = [
  {
    id: 'mi-1',
    title: 'Signature Wagyu Fillet',
    category: 'mains',
    price: 2450.00,
    description: 'A7 Grade wagyu, aged 28 days, served with organic heirloom vegetables and red wine reduction.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-_pvr7U2jcrnl-l9ILqyMXWM7DWjyTHXixY6VIk3d-QvLcpFfANZ48cuM-NY2oTYHhGYxoCkwpoTYKxBbwxg6CeJMkRNOIb_2z8MK5oaQ-_EJww4q-_PHM0he-x4yHjAgPVafhoHyOLM48DhfRfN_gntisjx5X5NOjrDbFhtYhRo88QiHPuc0tRM4rPUtQPUwO2EP_GTxWDNYbIolJbR2o5YcUg1Bf6pTW1y_2tZMoGVfa0MdtPfVblsAjIhQblhal6LacMWmERya',
    inStockCount: 42,
    isAvailable: true,
    tag: 'Main',
  },
  {
    id: 'mi-2',
    title: 'Lobster Thermidor',
    category: 'seafood',
    price: 2850.00,
    description: 'Classic French preparation with brandy-infused béchamel, Gruyère cheese, and fresh tarragon.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0DNNV1apnk7GM3QTgxGtxzjtnBz_nDFfVUbawxyIookxWHUCPrK9XkdTNc2E1UHLz8Axci_-AwoqHzHEwDY9LS0-GTNltFWfuXIoYzLID-pBOy-BgC2sTraVc49OGvWPVwnu7A65ASeHY4ykiiuauRyH9cLBPeRmro0mv2vyA81_neXpihh--vBJz6ggNzyjlxxZnHVU4XK1Koh_f6glggDyWKHZmAHB4SJBbz3P3jaagL_ub2tv_hyVa0YnL896aVEzJlPb3H4pg',
    inStockCount: 8,
    isAvailable: true,
    tag: 'Low Stock',
  },
  {
    id: 'mi-3',
    title: 'Valrhona Lava Cake',
    category: 'desserts',
    price: 450.00,
    description: 'Warm 70% dark chocolate center, served with Madagascan vanilla bean gelato and gold leaf.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCu67u-UVBOdd0sMoeBzsBsEHLeb8Dk4c_ch23u6on_6Rs8mv55PP5qVF6daPkhKC0BPf-_XYTm1PM3cbHvqgPX9hhvgf0xgbPH1PKx-3ifmO5LS_KSEVU-8SXPW5ErthUyci-8b3fh5AEruGVxFmCcgImyYQbu3t9KslUa3NPXJKQnzkisRw9_GLiLEsbR3VjI-F_CjTZb7BFXRUrUtcTuY8bNKAgZ1yxszN2yYiQMXdcJuQzaXJuYwdVRZBZX_0d0RmkvykkQw5RD',
    inStockCount: 0,
    isAvailable: false,
    tag: 'Inactive',
  },
  {
    id: 'mi-4',
    title: 'Mediterranean Mezze',
    category: 'starters',
    price: 480.00,
    description: 'Roasted garlic hummus, muhammara, cucumber tzatziki, and warm hand-made pita bread.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALxiuLsyEsYleYI_sM8aPrYzpJnhvdDHIOfGt7tPGeE4Hp5A7zivbRwTIMF5ol2SnHvNDXXg3npdJIxrwCGHl_vqhtwDxZbQRZBBLPqAs0o9Qmr7dcOQxWwRv-Wb1CzQbzSmL6IO-3Uh_ERk0f5oP5sCNIJvwCQVxhwhBZyk9WhYz5Lbh6N2AelXyrokv6dDxi4cmQ0rRJHJah6lbXSrcOjbN6IQepWL1UT1YCf-cRdsgVkW1tyw074mZtWqmojuuDRrErktxQgMlI',
    inStockCount: 25,
    isAvailable: true,
    tag: 'Vegetarian',
  },
  {
    id: 'mi-5',
    title: 'Pan-Seared Scallops',
    category: 'seafood',
    price: 890.00,
    description: 'U10 scallops, sweet pea emulsion, crispy guanciale, and citrus-infused fennel salad.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQfmmYz2kd5HSmwYoerANoJUu_mlwu9xG5MZX2xAAiaX7uuQaiC8LDKt_k5KVVGoaXSV1GYOXtKEQetIVISyteyviUCJima1Pm97cLH_eKajfFukpUT53TlGyh0D-ul-5kGmDILOTynLIt9n0tFrtT3EKdTQ4iQz3qB4bwIJMdGvBLiw3Y6ARO0GnA0ZCxZ0PjXAbHTTeN2cIH5d-1f5uLLSK_iur22IElL0XTt_fH9uSUOlpEpg4j038APe1pVF3Hf8XDAkccfHAN',
    inStockCount: 18,
    isAvailable: true,
    tag: 'Seafood',
    revenueThisMonth: 142800,
  },
  {
    id: 'mi-6',
    title: 'Botanical Garden',
    category: 'drinks',
    price: 650.00,
    description: 'Small-batch gin, elderflower liqueur, fresh pressed grapefruit, and rosemary smoke.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDs5b1KYnCH3kE2BvdTGc6MnhqHoisSqtei8wlha9KsowaIhFKGRCR98tq9zodmYySBRfSXTQ-SwCl7qbU7ttW0hzrj1zAEx_JvZIiAlyL5XOi3AlPJ_iCFTRRb_5bhqDUDSeBabl-WNFPprwQXlActKYtvh1I1ePSKJ4r_cJsnHRifugOSXSspxRTt__5WftvNPrkf_WoEF2X12Kcu4EEemqabi1OqzNnpIxD5CSv5tVjwukY3B2Q4n8JzUDpUADOzyECpYThcKvEc',
    inStockCount: 50,
    isAvailable: true,
    tag: 'Cocktail',
  },
  {
    id: 'mi-7',
    title: 'The Heritage Wagyu Burger',
    category: 'mains',
    price: 780.00,
    description: 'Grass-fed wagyu beef, 24-month aged gruyère, truffle aioli, and caramelized onions on a house-made brioche bun.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDApjsYEg0jUhpHEmN74jzK74vtuaos9f2dJgAYtB5S50rh_mJTw7AomvITmIG6ZX0DOzs0q0ZxSET-MGmn_kytSC4dL9I-8CeEAxpPZydOkMiHJ9YnqlTPm87LRsrh1EoNc-vQSDJxFTneKmmaubtC_Vf3bbN48F7zLJtiOCOPi8YDWcrom-9hZgqhmkoI8vti0QubQGY6qlUB2AbkHZItVaFtZnj6EFmB2Gt2509J35v2jebWGCnuQDF-Y7HEdxwPLsn1-BvOWJI2',
    inStockCount: 30,
    isAvailable: true,
    tag: 'Chef Special',
  },
  {
    id: 'mi-8',
    title: 'Summer Harvest Salad',
    category: 'starters',
    price: 420.00,
    description: 'Vibrant garden salad with edible flowers, blood orange segments, and aged balsamic glaze.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVpnhRXRv6_IKu1ocJ2fi0dO22RMLT1DiFuysSc_SEIBa5qb7aiXfwERRQcnxLZ83ggFH5JbMWSTeZRrR8QqDEuECWUgX9jr3kGUkQyzSMsW-uQEmjDBsYQP32iq99lMw8fi1aLkrkUsnJPB25GQrlPTPy9vVrLhMdrNrlftN0xjeUghkIMcSuD5YcfiejPw1LcXo4mBlKg8Tl_VjFpfTj6aLrTf0GjccMujtYmKxkhppyT-o_WErNmNfEFMfy3nVWqjnaoQ2iJehd',
    inStockCount: 22,
    isAvailable: true,
    tag: 'Vegetarian',
    revenueThisMonth: 125000,
  }
];

// Seed realistic sales log (past 14 days)
const generateSalesLog = () => {
  const log: any[] = [];
  const items = menuItems;
  const days = 14;
  const now = new Date();
  
  // Base daily demand multipliers by day of week (0 = Sunday, 6 = Saturday)
  const dayMultipliers = [1.2, 0.8, 0.9, 1.0, 1.1, 1.5, 1.8];

  for (let i = 1; i <= days; i++) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dayOfWeek = date.getDay();
    const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayOfWeek];
    const dateStr = date.toISOString().split('T')[0];

    items.forEach(item => {
      // Different base volume per item
      let baseVolume = 10;
      if (item.id === 'mi-1') baseVolume = 15; // Wagyu Fillet (High)
      if (item.id === 'mi-2') baseVolume = 12; // Lobster (Medium-High)
      if (item.id === 'mi-3') baseVolume = 8;  // Lava Cake (Medium)
      if (item.id === 'mi-6') baseVolume = 28; // Botanical Garden (Very High)
      if (item.id === 'mi-7') baseVolume = 25; // Wagyu Burger (High)
      if (item.id === 'mi-8') baseVolume = 14; // Summer Salad (Medium, decreasing)

      // Apply day of week multiplier and add random variation
      let quantity = Math.round(baseVolume * dayMultipliers[dayOfWeek] * (0.85 + Math.random() * 0.3));

      // Simulate a downward trend for Summer Salad (Menu Fatigue)
      if (item.id === 'mi-8') {
        const trendFactor = (days - i) / days; // Lower sales recently (i is days ago, so larger i means older)
        quantity = Math.round(quantity * (0.5 + trendFactor * 0.5));
      }

      // Simulate a surge for Wagyu Burger
      if (item.id === 'mi-7') {
        const surgeFactor = i / days; // Higher sales recently
        quantity = Math.round(quantity * (0.8 + surgeFactor * 0.4));
      }

      log.push({
        id: `sale-${item.id}-${dateStr}`,
        menuItemId: item.id,
        menuItemTitle: item.title,
        quantity,
        date: dateStr,
        dayName,
      });
    });
  }
  return log;
};

const salesLog = generateSalesLog();

// In-memory orders tracking
let orders: any[] = [];

// AI Risk Signals Fallback if Gemini fails or is not configured
const defaultRiskSignals = [
  {
    id: 'rs-1',
    title: 'Ingredient Waste Spike',
    description: 'Avocado usage up 24% without matching sales increase. Audit recommended for prep waste.',
    type: 'error',
    colorClass: 'bg-red-600',
  },
  {
    id: 'rs-2',
    title: 'Labor Fatigue Warning',
    description: 'Staff turnover probability high in Kitchen Dept (B-Shift) based on overtime patterns.',
    type: 'warning',
    colorClass: 'bg-[#4f1f19]',
  },
  {
    id: 'rs-3',
    title: 'Menu Fatigue',
    description: 'Summer Salad orders decreased 15% WoW. Consider seasonal rotation update.',
    type: 'info',
    colorClass: 'bg-[#003527]',
  }
];

// API Routes

// 1. Fetch menu items
app.get('/api/menu', async (req, res) => {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('menu_items').select('*').order('id');
      if (!error && data && data.length > 0) {
        const mapped = data.map((item: any) => ({
          id: item.id,
          title: item.title,
          category: item.category,
          price: item.price,
          description: item.description,
          imageUrl: item.image_url || item.imageUrl,
          inStockCount: item.in_stock_count !== undefined ? item.in_stock_count : item.inStockCount,
          isAvailable: item.is_available !== undefined ? item.is_available : item.isAvailable,
          tag: item.tag
        }));
        return res.json(mapped);
      }
      if (error) {
        console.error('Error fetching menu from Supabase, falling back to in-memory:', error);
      }
    } catch (e) {
      console.error('Exception fetching menu from Supabase, falling back to in-memory:', e);
    }
  }
  res.json(menuItems);
});

// 2. Toggle menu item availability
app.patch('/api/menu/:id', async (req, res) => {
  const { id } = req.params;
  const { isAvailable } = req.body;

  if (supabase) {
    try {
      let { data, error } = await supabase.from('menu_items')
        .update({ is_available: isAvailable })
        .eq('id', id)
        .select();
        
      if (error) {
        const result = await supabase.from('menu_items')
          .update({ isAvailable })
          .eq('id', id)
          .select();
        data = result.data;
        error = result.error;
      }

      if (!error && data && data.length > 0) {
        const item = data[0];
        return res.json({
          id: item.id,
          title: item.title,
          category: item.category,
          price: item.price,
          description: item.description,
          imageUrl: item.image_url || item.imageUrl,
          inStockCount: item.in_stock_count !== undefined ? item.in_stock_count : item.inStockCount,
          isAvailable: item.is_available !== undefined ? item.is_available : item.isAvailable,
          tag: item.tag
        });
      }
      if (error) {
        console.error('Error updating menu in Supabase, falling back to in-memory:', error);
      }
    } catch (e) {
      console.error('Exception updating menu in Supabase, falling back to in-memory:', e);
    }
  }
  
  const itemIndex = menuItems.findIndex(m => m.id === id);
  if (itemIndex !== -1) {
    menuItems[itemIndex] = {
      ...menuItems[itemIndex],
      isAvailable: isAvailable !== undefined ? isAvailable : !menuItems[itemIndex].isAvailable
    };
    res.json(menuItems[itemIndex]);
  } else {
    res.status(404).json({ error: 'Item not found' });
  }
});

// 3. Get all orders
app.get('/api/orders', async (req, res) => {
  if (supabase) {
    try {
      const { data, error } = await supabase.from('orders').select('*');
      if (!error && data) {
        const mapped = data.map((o: any) => ({
          id: o.id,
          orderNum: o.order_num || o.orderNum,
          tableOrType: o.table_or_type || o.tableOrType,
          title: o.title,
          details: o.details,
          timeAgo: o.time_ago || o.timeAgo || 'Just now',
          priority: o.priority,
          stage: o.stage
        }));
        return res.json(mapped);
      }
      if (error) {
        console.error('Error fetching orders from Supabase, falling back to in-memory:', error);
      }
    } catch (e) {
      console.error('Exception fetching orders from Supabase, falling back to in-memory:', e);
    }
  }
  res.json(orders);
});

// 4. Create an order
app.post('/api/orders', async (req, res) => {
  const { tableOrType, title, details, priority } = req.body;
  const newOrder = {
    id: `ko-${Date.now()}`,
    orderNum: `#${Math.floor(1000 + Math.random() * 9000)}`,
    tableOrType,
    title,
    details,
    timeAgo: 'Just now',
    priority: priority || 'normal',
    stage: 'new',
  };

  if (supabase) {
    try {
      const insertObj = {
        id: newOrder.id,
        order_num: newOrder.orderNum,
        table_or_type: newOrder.tableOrType,
        title: newOrder.title,
        details: newOrder.details,
        time_ago: newOrder.timeAgo,
        priority: newOrder.priority,
        stage: newOrder.stage
      };
      let { data, error } = await supabase.from('orders').insert([insertObj]).select();
      
      if (error) {
        const insertObjCamel = {
          id: newOrder.id,
          orderNum: newOrder.orderNum,
          tableOrType: newOrder.tableOrType,
          title: newOrder.title,
          details: newOrder.details,
          timeAgo: newOrder.timeAgo,
          priority: newOrder.priority,
          stage: newOrder.stage
        };
        const result = await supabase.from('orders').insert([insertObjCamel]).select();
        data = result.data;
        error = result.error;
      }

      if (!error && data && data.length > 0) {
        const o = data[0];
        return res.status(201).json({
          id: o.id,
          orderNum: o.order_num || o.orderNum,
          tableOrType: o.table_or_type || o.tableOrType,
          title: o.title,
          details: o.details,
          timeAgo: o.time_ago || o.timeAgo || 'Just now',
          priority: o.priority,
          stage: o.stage
        });
      }
      if (error) {
        console.error('Error inserting order in Supabase, falling back to in-memory:', error);
      }
    } catch (e) {
      console.error('Exception inserting order in Supabase, falling back to in-memory:', e);
    }
  }

  orders = [newOrder, ...orders];
  res.status(201).json(newOrder);
});

// 5. Update order stage
app.patch('/api/orders/:id', async (req, res) => {
  const { id } = req.params;
  const { stage } = req.body;

  if (supabase) {
    try {
      const { data, error } = await supabase.from('orders').update({ stage }).eq('id', id).select();
      if (!error && data && data.length > 0) {
        const o = data[0];
        return res.json({
          id: o.id,
          orderNum: o.order_num || o.orderNum,
          tableOrType: o.table_or_type || o.tableOrType,
          title: o.title,
          details: o.details,
          timeAgo: o.time_ago || o.timeAgo || 'Just now',
          priority: o.priority,
          stage: o.stage
        });
      }
      if (error) {
        console.error('Error updating order in Supabase, falling back to in-memory:', error);
      }
    } catch (e) {
      console.error('Exception updating order in Supabase, falling back to in-memory:', e);
    }
  }
  
  const orderIndex = orders.findIndex(o => o.id === id);
  if (orderIndex !== -1) {
    orders[orderIndex] = { ...orders[orderIndex], stage };
    res.json(orders[orderIndex]);
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// 6. Gemini-powered forecasting route
app.get('/api/forecast', async (req, res) => {
  if (!ai) {
    console.log('Gemini API client not initialized. Using simulated risk signals.');
    return res.json(defaultRiskSignals);
  }

  try {
    let currentMenu = menuItems;
    if (supabase) {
      try {
        const { data, error } = await supabase.from('menu_items').select('*');
        if (!error && data && data.length > 0) {
          currentMenu = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            price: item.price,
            description: item.description,
            imageUrl: item.image_url || item.imageUrl,
            inStockCount: item.in_stock_count !== undefined ? item.in_stock_count : item.inStockCount,
            isAvailable: item.is_available !== undefined ? item.is_available : item.isAvailable,
            tag: item.tag
          }));
        }
      } catch (e) {
        console.error('Exception fetching menu for forecast:', e);
      }
    }

    let currentSalesLog = salesLog;
    if (supabase) {
      try {
        const { data, error } = await supabase.from('sales_log').select('*');
        if (!error && data && data.length > 0) {
          currentSalesLog = data.map((s: any) => ({
            id: s.id,
            menuItemId: s.menu_item_id || s.menuItemId,
            menuItemTitle: s.menu_item_title || s.menuItemTitle,
            quantity: s.quantity,
            date: s.date,
            dayName: s.day_name || s.dayName
          }));
        }
      } catch (e) {
        console.error('Exception fetching sales log for forecast:', e);
      }
    }

    // Aggregate sales data per item to send to Gemini
    const itemSalesSummary = currentMenu.map(item => {
      const itemSales = currentSalesLog.filter(s => s.menuItemId === item.id);
      const totalSales = itemSales.reduce((sum, s) => sum + s.quantity, 0);
      const avgDailySales = Number((totalSales / 14).toFixed(1));
      
      // Get sales on Fridays/Saturdays specifically (since it is peak time)
      const weekendSales = itemSales.filter(s => s.dayName === 'Friday' || s.dayName === 'Saturday');
      const avgWeekendSales = Number((weekendSales.reduce((sum, s) => sum + s.quantity, 0) / 4).toFixed(1));

      return {
        id: item.id,
        title: item.title,
        category: item.category,
        currentStock: item.inStockCount,
        isAvailable: item.isAvailable,
        avgDailySales,
        avgWeekendSales,
        totalSalesLast14Days: totalSales
      };
    });

    const prompt = `
You are MenuSync Pro's AI Operations and Demand Forecasting Assistant.
Analyze the following restaurant menu items, their current stock counts, and their historical sales summary (last 14 days).
Predict which items are at risk of running out of stock (stock-out) or show other interesting patterns (e.g. Menu Fatigue where sales are dropping, or sudden demand spikes).

Menu Items and Sales Summary:
${JSON.stringify(itemSalesSummary, null, 2)}

Provide exactly 3 operational risk signals. One of them MUST be a "Low Stock Risk" for an item that has high average weekend/daily sales relative to its current stock (e.g., Lobster Thermidor has stock = 8 but high demand).
Another signal should flag "Menu Fatigue" for an item with declining sales (like Summer Harvest Salad).
Another signal can flag labor fatigue, prep waste, or ingredient waste spikes.

Format the output strictly as a JSON array of RiskSignal objects. Do not wrap the JSON in markdown blocks like \`\`\`json. Return only the raw JSON string.

TypeScript Interface for RiskSignal:
interface RiskSignal {
  id: string; // unique identifier (e.g. rs-1)
  title: string; // clear title, e.g., "Low Stock Warning: Lobster Thermidor"
  description: string; // detailed explanation with numbers/statistics from the data
  type: 'error' | 'warning' | 'info'; // type of risk
  colorClass: string; // Tailwind bg class: 'bg-red-600' (for error), 'bg-[#4f1f19]' (for warning), 'bg-[#003527]' (for info)
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const responseText = response.text || '';
    const riskSignals = JSON.parse(responseText.trim());
    
    res.json(riskSignals);
  } catch (error) {
    console.error('Error generating AI forecast:', error);
    res.json(defaultRiskSignals);
  }
});

// Serve static assets in production, or use Vite dev server in development
const isProd = process.env.NODE_ENV === 'production';
const distPath = path.resolve(__dirname, 'dist');

if (!isProd) {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa'
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(distPath));
  
  // Fallback for single page applications (SPA) in production
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

export default app;
