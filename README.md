# Hari Holiday Home

Standalone **Next.js 15** travel booking website, customer portal (`/my-trips`), employee CRM (`/agent`), and admin console (`/admin`) — **no Docker or external database required to run locally or deploy to Vercel**.

## Quick Start

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

### Demo Login Accounts
Visit **http://localhost:3000/login** and use the one-click demo buttons (powered by the built-in Next.js API route at `/api/v1/*`):

- **Demo Admin** → `admin@hariholidayhome.local` (opens `/admin`)
- **Demo CRM Agent** → `agent@hariholidayhome.local` (opens `/agent`)
- **Customer Portal** → register or sign in with any email to open `/my-trips`

## Project Structure

```text
Hari Travel/
├── apps/
│   └── web/                          # Standalone Next.js 15 App Router site
│       ├── public/images/            # 19 curated destination, villa & cruise photos
│       └── src/
│           ├── app/
│           │   ├── api/v1/[...path]/ # Built-in local API (auth, enquiries, admin, CRM, customer)
│           │   ├── admin/            # Business overview with live charts, bookings, catalog, employees, audit logs
│           │   ├── agent/            # Employee CRM (leads, quotations, bookings)
│           │   ├── my-trips/         # Customer portal (enquiries, quotes, bookings, payments, documents)
│           │   ├── destinations/     # 16 domestic & international destination pages
│           │   ├── packages/         # Holiday packages & comparison
│           │   ├── villas/           # Private villas & holiday homes
│           │   ├── cruises/          # Cordelia Cruises enquiry desk
│           │   ├── custom-trip/      # Custom itinerary request planner
│           │   └── legal/            # Privacy, terms, cancellation & refund policies
│           ├── components/           # Shared UI (BrandLogo, Navbar, HeroBackgroundCarousel, AdminCharts, etc.)
│           └── lib/                  # API client & catalog data
├── packages/
│   ├── shared/                       # Shared enums & domain types
│   └── validators/                   # Shared Zod validation schemas
├── documentation/                    # Product requirements & design documentation
├── package.json                      # Workspace scripts (dev, build, typecheck, start)
└── tsconfig.base.json                # Shared TypeScript config
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server on `http://localhost:3000` |
| `npm run typecheck` | Type-check `@hhh/shared`, `@hhh/validators`, and `@hhh/web` |
| `npm run build` | Build shared packages and the production Next.js app |
| `npm run start` | Run the production Next.js server |

## Connecting an External Backend (Optional)

By default, all frontend API calls use the built-in `/api/v1` route inside `apps/web`. To point the app at an external REST backend later, set:

```env
NEXT_PUBLIC_API_URL=https://your-api.example.com/api/v1
```
