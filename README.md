# Hari Holiday Home — Travel Booking Platform, Customer Portal & CRM

Full-stack travel booking, enquiry management, and holiday operations platform for **Hari Holiday Home** (India & international travel, INR `₹`).

> [!IMPORTANT]
> **Pre-Launch Verification Notice:** Initial package pricing, dates, office address, and contact details are preserved in `DRAFT` / `UNVERIFIED` state until confirmed by the business owner.

---

## 1. Monorepo Structure

```text
hari-holiday-home/
├── apps/
│   ├── web/                 # Next.js 15 App Router frontend (Tailwind CSS v4)
│   └── api/                 # NestJS 11 modular monolith API + Prisma PostgreSQL
├── packages/
│   ├── shared/              # Shared enums (UserRole, BookingStatus, PriceUnit, ProductStatus)
│   ├── validators/          # Zod schemas for enquiries, registration, and login
│   ├── booking-engine/      # 24-state booking lifecycle guard & HHH-YYYY-NNNNNN formatter
│   └── pricing-engine/      # Integer-paise quotation, tax, discount, deposit & refund math
├── documentation/           # Phase 0–2 audit, sitemap, BRD, UI/UX, ER schema, API, RBAC, roadmap
├── docker-compose.yml       # PostgreSQL 16 + Mailpit local email sandbox
└── .env.example             # Environment variable template
```

---

## 2. Features Implemented (Phases 0–5)

### Public Website (`apps/web`)
- **Homepage (`/`):** Full-bleed coastal hero scene, travel search bar (`/search`), photographed popular destinations, featured draft packages, private luxury villas showcase, Cordelia Cruises highlight, and custom enquiry form.
- **Destinations (`/destinations`, `/destinations/domestic`, `/destinations/international`, `/destinations/[slug]`):** 16 dedicated destination pages (9 domestic India + 7 international) with best seasons, attractions, experiences, category filters, and enquiry forms.
- **Packages (`/packages`, `/packages/[slug]`, `/packages/compare`):** Preserved initial packages (`Goa Staycation Offer`, `Sikkim — Gangtok and Darjeeling Tour`, `Magnificent Kerala`, `Golden Temple and Vaishno Devi Trip`) in `DRAFT / Custom Quote` state with consistent-unit comparison.
- **Villas & Farmhouses (`/villas`, `/villas/[slug]`, `/farmhouses`):** Private luxury villas (including `Panchgani Luxury 3 BHK Villa`) and group/celebration stay enquiries.
- **Cruises (`/cruises`, `/cruises/cordelia`):** Cordelia Cruises showcase and availability request workflow.
- **Custom Trip Planner & Enquiries (`/custom-trip`, `/enquire`):** Captures destination, departure city, dates, travellers, accommodation type, budget, and special requirements, creating a `Lead` record with a unique `ENQ-YYYY-XXXXXX` reference number via `POST /api/v1/enquiries`.
- **Legal, Info & Support (`/about`, `/faq`, `/contact`, `/support`, `/legal/*`):** DPDP-aligned Privacy Policy, Terms & Conditions, Cancellation Policy, and Refund Policy.

### Customer Portal (`/my-trips`)
- **Dashboard (`/my-trips`):** Live counts for enquiries, pending quotations, active bookings, and payments due.
- **Enquiries (`/my-trips/enquiries`):** View submitted enquiries and reference numbers.
- **Quotations (`/my-trips/quotations`):** Review itemized quotes, request modifications, or accept a quote (automatically creates a `Booking` in `AWAITING_PAYMENT` with an `HHH-YYYY-NNNNNN` reference).
- **Bookings (`/my-trips/bookings`, `/my-trips/bookings/[id]`):** View booking totals, paid/remaining balances, 24-state status history, supplier confirmations, and submit cancellation requests.
- **Payments, Documents, Profile & Support (`/my-trips/payments`, `/my-trips/documents`, `/my-trips/profile`, `/my-trips/support`):** View payment balances, document release rules, update profile, and contact support.

### Backend API (`apps/api`)
- **Auth & RBAC:** JWT authentication (`JwtAuthGuard`), 9-role `RolesGuard`, `bcryptjs` password hashing, and `AuditLog` tracking (`CUSTOMER_REGISTERED`, `LOGIN_SUCCESS`, `LOGIN_FAILED`, `ENQUIRY_CREATED`, `QUOTATION_ACCEPTED_BOOKING_CREATED`, etc.).
- **Security Middleware:** Helmet headers, CORS restricted to `APP_URL`, and `@nestjs/throttler` rate limiting (100 req/min).
- **Swagger / OpenAPI:** Interactive API docs at `http://localhost:4000/api/docs` (in non-production mode).

---

## 3. How IDs, Passwords & Accounts Work

No hardcoded default passwords are stored in the repository or seed script.

### Customer Accounts (`/register` & `/login`)
1. Go to **`http://localhost:3000/register`**.
2. Enter your **Full Name**, **Email** (your login ID), **Mobile Number**, **Password** (minimum 8 characters), and accept the **DPDP Privacy Policy consent** checkbox.
3. Submitting sends `POST /api/v1/auth/register`, which hashes the password with `bcryptjs` (cost 12), creates a `User` + `CustomerProfile` + `ConsentRecord` + `CUSTOMER` role assignment in PostgreSQL, and returns a JWT `accessToken`.
4. To sign in later, go to **`http://localhost:3000/login`** and enter your **Email** and **Password**.
   - `CUSTOMER` accounts are routed to `/my-trips`.
   - Staff roles (`TRAVEL_CONSULTANT`, `BOOKING_OPERATIONS`, `FINANCE_EXECUTIVE`, `CUSTOMER_SUPPORT`, `CONTENT_MANAGER`, `AUDITOR`) route to `/agent`.
   - Admin roles (`SUPER_ADMIN`, `BUSINESS_MANAGER`) route to `/admin`.

### Staff & Admin Accounts (Local Development)
The database seed (`npm run db:seed`) creates all **9 RBAC roles** in the `Role` table and, when `NODE_ENV !== 'production'`, seeds two local dev accounts (defined in `apps/api/prisma/seed.ts`):

| Portal | Role | Email (ID) | Password |
| :--- | :--- | :--- | :--- |
| **Admin Console** (`/admin`) | `SUPER_ADMIN` | `admin@hariholidayhome.local` | `DEV_SEED_PASSWORD` or `DevPass@2026` |
| **Employee CRM** (`/agent`) | `TRAVEL_CONSULTANT` | `agent@hariholidayhome.local` | `DEV_SEED_PASSWORD` or `DevPass@2026` |

> [!WARNING]
> These accounts are for local development only and are never seeded when `NODE_ENV=production`. Infrastructure/database credentials for local Docker are in `.env.example` / `.env`.

---

## 4. Local Setup & Commands

### Prerequisites
- Node.js `>= 20` and npm `>= 10`
- Docker Desktop (for PostgreSQL 16 and Mailpit)

### First-Time Setup
```powershell
# 1. Install dependencies
npm install

# 2. Configure environment files
copy .env.example .env
copy .env apps\api\.env

# 3. Start PostgreSQL & Mailpit
docker compose up -d

# 4. Generate Prisma client, apply migrations, and seed initial data
npm run db:generate
npm run db:migrate
npm run db:seed
```

### Running the Apps
```powershell
# Terminal 1 — Start NestJS API (http://localhost:4000/api/v1)
npm run dev:api

# Terminal 2 — Start Next.js Web App (http://localhost:3000)
npm run dev:web
```

### Build, Typecheck & Tests
```powershell
npm run build
npm run typecheck
npm test
```

---

## 5. Planned Roadmap (Phases 6–10)
- **Phase 6:** Employee / Travel Agent CRM (`/agent`) — Lead assignment, visual quotation builder, supplier confirmations.
- **Phase 7:** Administrator Dashboard (`/admin`) — Staff/RBAC management, CMS, media library, finance & audit reports.
- **Phase 8:** Payment Gateway (Razorpay/Cashfree webhook verification), email templates, WhatsApp Business API, PDF generation.
- **Phase 9–10:** Full E2E security/permission testing, owner content/pricing sign-off, and production deployment.
