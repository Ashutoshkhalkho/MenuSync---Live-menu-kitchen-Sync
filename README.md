# MenuSync — Live Menu & Kitchen Sync Platform
### VibeAthon 6.0 — Smart Restaurant Management System

MenuSync is a real-time restaurant operations platform that keeps customers, kitchen staff, and management in sync. It manages live menu item availability, tracks kitchen order pipelines, and utilizes Google Gemini AI to forecast and flag potential dish stock-outs before they happen.

---

## 👥 Team Details
- **Team**: Solo (Ashutosh)
- **Duration**: 3 Days (VibeAthon Hackathon Timeline)

---

## 🛠️ Technology Stack

| Layer | Technology | Description |
|---|---|---|
| **Frontend** | React (v19) + TypeScript | Responsive, modern Single-Page Application (SPA) |
| **Styling** | TailwindCSS (v4) | Utility-first CSS for sleek styling and transitions |
| **Backend** | Express (Node.js) | Light, fast REST API server with unified development support |
| **Bundling** | Vite + Esbuild | Vite for client-side asset compilation, Esbuild for bundling the Node server |
| **Database** | Supabase (PostgreSQL) | Managed database to persist menu availability, orders, and sales data |
| **AI Layer** | Google Gemini API (`gemini-2.5-flash`) | Analyzes sales telemetry to generate proactive stock-out risk signals |

---

## ✨ Features & User Stories Completed

### 1. Unified Development Architecture
- Runs on a **single port (`3000`)** in both development and production.
- Programmatically mounts the Vite development server as middleware in development, allowing full hot module reloading (HMR) alongside backend API endpoints.

### 2. Live Database Sync & Graceful Fallback
- Connected to a real **Supabase PostgreSQL database** for menu items, orders, and sales logs.
- **Graceful Fallback**: If database environment keys are missing, the server logs a notice and operates on an in-memory dataset, ensuring the project is immediately demoable without any configuration.

### 3. Gemini-Powered Demand Forecasting
- The backend compiles aggregated 14-day sales log history and current stock counts.
- It queries the Gemini API (`gemini-2.5-flash`) to generate structured JSON forecasting signals (e.g. low stock warnings, menu fatigue, and waste warnings) presented on the executive analytics dashboard.
- Whenever a menu item is toggled, the analytics dynamically refetch and recalculate prediction signals live.

---

## 🚀 Running Locally

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- A **Supabase** account/project
- A **Google AI Studio** Gemini API Key

### 2. Configure Environment Variables
Create a `.env` file in the root directory (based on `.env.example`):
```env
GEMINI_API_KEY="your-gemini-api-key"
APP_URL="http://localhost:3000"

SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_ANON_KEY="your-supabase-anon-key"
```

### 3. Setup Supabase Tables
1. Open your project in the **Supabase Dashboard** -> **SQL Editor**.
2. Create a new query, paste the contents of the **[schema.sql](schema.sql)** file, and click **Run**.
   - *This will automatically create tables (`menu_items`, `orders`, `sales_log`), configure public row-level access policies (RLS), and seed mock data.*

### 4. Install & Start
```bash
# Install dependencies
npm install

# Start the unified dev server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Production Deployment

To build the application for deployment (e.g., to Vercel, Render, or Google Cloud Run):

```bash
# Compile client assets and bundle server.ts into server.js
npm run build

# Start the production server
node server.js
```
The build process compiles client-side code into `dist/` and uses `esbuild` to compile `server.ts` into a lightweight `server.js` file (externalizing dependencies to prevent bloating the package).
