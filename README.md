# COBALT SKIES 2026 — National College Fest Platform

**Live Site:** https://cobalt-skies.pages.dev/

![Cobalt Skies Banner](https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=80)

**COBALT SKIES 2026** is a full-stack national-level college festival management and ticketing platform built with a **Swiss Neo-Brutalist ("Cobalt Paper & Ink")** visual system. Students can browse cultural and technical competitions, enter dedicated LAN/esports brackets, register solo or as squads, pay via Razorpay UPI (or built-in test mode), and print perforated digital E-Passes.

---

## Design System & Visual Identity

- **Palette:** Warm archival paper (`#F4F1EA` / `#EAE5DA` / `#FBF9F4`), International Cobalt (`#0B3EFF`), Carbon Ink (`#0B0B0E`), Acid Lime (`#D6FF3F` for live/arena states), and Signal Red (`#E03C28`).
- **Two Distinct Venues, One System:**
  - **Events Programme** uses warm Cobalt Paper & Ink editorial poster layouts with a Grid / Timetable Index toggle.
  - **Arcade & LAN** switches to a stark matte-ink `arena-grid` takeover with acid-lime slot-capacity bars and bracket specs.
- **Typography:** **Archivo** (heavy poster display), **Instrument Serif** (italic editorial accents), **Instrument Sans** (UI/body), and **IBM Plex Mono** (indices, pass IDs, specs).
- **Motion (Framer Motion):** Scroll progress rule, masked typographic reveals, parallax photography frames, hover-pausable marquee strips, `layoutId` sliding tab/filter indicators, rolling countdown digits, and smooth route transitions—all respecting `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.
- **Sharp Architecture:** `0px` corners, `1px` hairline rules, offset brutalist hover shadows, subtle pure-CSS paper grain—zero glassmorphism or neon glow blobs.

---

## Key Features

### 1. Public Festival Showcase (`/`)
- Choreographed poster hero with immediate entrance, parallax amphitheatre photography, and integrated mechanical countdown strip (automatically switches to an edition/archive status banner after Nov 20, 2026).
- Asymmetric overview spread, ruled stats ledger, spotlight + grid of featured events, dark Arcade & LAN takeover band, format pillars, sponsor ledger, and a toast-backed Help Desk inquiry form.

### 2. Events Programme (`/events`, `/events/:slug`)
- Debounced search, category tabs (`Technical`, `Cultural`, `Literary`, `Fine Arts`, `Management`, `Music & Dance`, `Workshop`), `All / Solo / Team` filter, and sorting.
- Switch between **Poster Grid** and compact **Timetable Index** views.
- Split editorial event detail pages with rules, eligibility, prize pool ledger, student coordinators, and share link support.

### 3. Arcade & Esports Arena (`/games`, `/games/:slug`)
- Dedicated carbon-ink & acid-lime experience for PC LAN, Mobile, Console, Arcade, and Board/Strategy brackets.
- Live slot-capacity meters (`currentSlotsFilled / maxSlots`), hardware/platform specs, double-elimination format sheets, and esports marshal contacts.

### 4. Registration, Razorpay UPI & Printable E-Pass
- **Server-side fee integrity:** Entry fees are always computed from MongoDB models—never trusted from the client.
- **Razorpay UPI + Test Mode:** Supports Google Pay, PhonePe, Paytm, BHIM, and UPI QR with HMAC-SHA256 verification and webhook reconciliation. Automatically falls back to an interactive UPI simulator when live keys are omitted.
- **Idempotency & duplicate protection:** Prevents double-counting registrations on retried payment verification, prevents double-decrementing on repeated cancellations, and lets previously cancelled delegates re-register cleanly.
- **Physical-style E-Pass & Receipt:** Portaled modal (`Escape`, backdrop click, and pinned `Close` / `Print / PDF` bar) featuring a perforated tear line, QR verification stub, and clean `@media print` styling that prints only the ticket.

### 5. Delegate Accounts & Dashboard (`/login`, `/signup`, `/dashboard`)
- Split-poster authentication pages with demo quick-fill buttons and a **live delegate card preview** while signing up.
- Personal dashboard with sliding tabs for **Events**, **Arcade**, and **Payments**, plus one-click E-Pass opening.

### 6. Admin Console (`/admin`)
- Protected by JWT + RBAC (`admin` role) with a responsive mobile drawer sidebar.
- **Overview:** 6-KPI ruled ledger, top revenue competitions, quick actions, and live registrations feed.
- **Events & Games CRUD:** Create, edit, toggle open/closed, toggle team/solo and featured flags, manage slot limits, and delete records.
- **Registrations & Payments:** Search/filter passes, inspect team rosters and Razorpay refs, cancel registrations, and export **Registrations CSV** and **Payments CSV**.
- **User Accounts:** Search delegates, inspect college/USN details, and suspend/reactivate accounts.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 6, Tailwind CSS 3, React Router v7, Framer Motion 12, Lucide React, Canvas Confetti |
| **Backend** | Node.js (ES Modules), Express.js, Mongoose, Helmet, CORS, Morgan, Express Rate Limit |
| **Database** | MongoDB / MongoDB Atlas (with automatic embedded in-memory MongoDB fallback via `mongodb-memory-server`) |
| **Auth** | JWT, bcryptjs, RBAC middleware |
| **Payments** | Razorpay SDK, UPI QR, HMAC-SHA256 signature verification, webhooks |
| **Hosting** | Cloudflare Pages (frontend) + Render (backend) |

---

## Project Structure

```text
Cobalt Skies/
├── backend/
│   ├── src/
│   │   ├── config/             # MongoDB connection & Razorpay initialization
│   │   ├── controllers/        # Auth, Events, Games, Registrations, Payments, Admin
│   │   ├── middleware/         # Auth, Admin RBAC, Rate limiting, Error handling
│   │   ├── models/             # User, Event, Game, Registration, Payment schemas
│   │   ├── routes/             # Express API routes
│   │   ├── utils/              # Token generation, receipt/QR helpers, seed data
│   │   ├── scripts/            # Database seed & E2E integration test suite
│   │   └── server.js           # Express server entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── _redirects          # Cloudflare Pages / Netlify SPA rewrite rule
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/          # AdminSidebar (desktop + mobile drawer)
│   │   │   ├── common/         # Navbar, Footer, BrandMark, CountdownTimer, ReceiptModal, Route guards
│   │   │   ├── events/         # EventCard (poster + featured), EventFilters
│   │   │   ├── games/          # GameCard (arena + slot meter), GameFilters
│   │   │   ├── motion/         # MotionPrimitives (MaskReveal, ParallaxFrame, MarqueeStrip, etc.)
│   │   │   └── registration/   # 3-step portaled Registration & UPI Payment modal
│   │   ├── context/            # AuthContext, NotificationContext (brutalist toast stack)
│   │   ├── layouts/            # MainLayout, AdminLayout
│   │   ├── pages/              # Home, Events, Games, Login, Signup, Dashboard, NotFound, Admin views
│   │   └── services/           # API fetch wrappers (api, auth, event, game, payment, registration, admin)
│   ├── index.html              # Fonts, metadata, Razorpay Checkout script
│   ├── tailwind.config.js      # Swiss Paper & Ink design tokens
│   ├── vite.config.js          # Vite config with local /api proxy
│   ├── vercel.json             # Optional Vercel SPA rewrite rule
│   ├── .env.example
│   └── package.json
├── package.json                # Root orchestration scripts
└── README.md
```

---

## Local Development

### Prerequisites
- **Node.js** v18+
- **npm** (or pnpm)
- *(Optional)* External `MONGODB_URI` — if left blank, the backend automatically starts an embedded in-memory MongoDB server and seeds sample data on boot.

### 1. Install Dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Files
Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`.

**`backend/.env` defaults:**
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGODB_URI=
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@cobaltskies.com
ADMIN_PASSWORD=AdminPassword@2026
RAZORPAY_TEST_MODE=true
RAZORPAY_KEY_ID=rzp_test_DEMO_KEY
RAZORPAY_KEY_SECRET=demo_key_secret_not_used_in_test_mode
RAZORPAY_WEBHOOK_SECRET=demo_webhook_secret
```

**`frontend/.env` defaults:**
```env
# Leave empty locally to use Vite's /api proxy to localhost:5000
VITE_API_URL=
VITE_FEST_NAME=COBALT SKIES
VITE_FEST_YEAR=2026
```

### 3. Run the App (from repo root)
Start the backend in terminal 1 (`http://localhost:5000`, auto-seeds data):
```bash
npm run start:backend
```
*(Or `npm run dev:backend` for nodemon auto-reload.)*

Start the frontend in terminal 2 (`http://localhost:5173`):
```bash
npm run dev:frontend
```

### 4. Other Root Scripts
- `npm run build:frontend` — Production Vite build into `frontend/dist`
- `npm run seed` — Run the database seed script manually
- `npm run test:e2e` — Run the 12-check E2E integration test suite (with backend running on port `5000`)

---

## Demo Credentials

The seed script creates sample accounts for immediate testing (also available as quick-fill buttons on `/login`):

| Role | Email | Password |
| --- | --- | --- |
| **Administrator** | `admin@cobaltskies.com` | `AdminPassword@2026` |
| **Participant** | `aarav@example.com` | `Password@123` |

*(Change default credentials in production environment variables before real-world use.)*

---

## REST API Overview

| Group | Endpoints |
| --- | --- |
| **Health** | `GET /`, `GET /health`, `GET /api/health` |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `GET/PUT /api/auth/profile`, `POST /api/auth/forgot-password` |
| **Events** | `GET /api/events`, `GET /api/events/:identifier`, `POST /api/events`, `PUT /api/events/:id`, `DELETE /api/events/:id` |
| **Games** | `GET /api/games`, `GET /api/games/:identifier`, `POST /api/games`, `PUT /api/games/:id`, `DELETE /api/games/:id` |
| **Registrations** | `GET /api/registrations/my-registrations`, `GET /api/registrations/:identifier`, `GET /api/registrations` *(Admin)*, `PATCH /api/registrations/:id/cancel` *(Admin)* |
| **Payments** | `POST /api/payments/create-order`, `POST /api/payments/verify`, `POST /api/payments/webhook`, `GET /api/payments/my-payments` |
| **Admin** | `GET /api/admin/stats`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/toggle-block`, `GET /api/admin/payments`, `GET /api/admin/export/registrations`, `GET /api/admin/export/payments` |

---

## Deployment (Cloudflare Pages + Render)

The live deployment runs at **https://cobalt-skies.pages.dev/**.

### Backend — Render Web Service
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `node src/server.js`
- **Health Check Path:** `/api/health`
- **Environment Variables:** `NODE_ENV=production`, `FRONTEND_URL=https://cobalt-skies.pages.dev`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `RAZORPAY_TEST_MODE`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and optional `MONGODB_URI` (leave blank for in-memory demo DB; note data resets on sleep/redeploy).

### Frontend — Cloudflare Pages
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Build Output Directory:** `dist`
- **Environment Variables:** `VITE_API_URL` (your Render backend URL) and `NODE_VERSION=20`.
- Client-side routing is handled by [`frontend/public/_redirects`](frontend/public/_redirects) (`/* /index.html 200`). For Vercel, [`frontend/vercel.json`](frontend/vercel.json) provides the equivalent rewrite rule.

---

*Built for Cobalt Skies 2026 — Student Festival Council.*
