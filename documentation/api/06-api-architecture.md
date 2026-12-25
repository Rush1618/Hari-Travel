# API Architecture — Hari Holiday Home

**Framework:** NestJS (TypeScript Modular Monolith)  
**Protocol:** REST JSON over HTTPS (`/api/v1/...`)  
**Documentation:** OpenAPI 3.1 / Swagger (`/api/docs` restricted in production)  
**Validation:** Zod / `class-validator` DTOs with strict whitelist & transform

---

## 1. Module Structure

| Module | Base Path | Responsibility |
| :--- | :--- | :--- |
| `AuthModule` | `/api/v1/auth` | Registration, login, OTP verification, MFA, JWT/session refresh, logout |
| `PublicCatalogModule` | `/api/v1/public` | Published destinations, packages, villas, cruises, FAQs, CMS content, search |
| `EnquiryModule` | `/api/v1/enquiries` | Public enquiry submission → lead creation + ref number + notifications |
| `CustomerPortalModule` | `/api/v1/customer` | Customer profile, my enquiries, quotes, bookings, documents, requests, tickets |
| `CrmModule` | `/api/v1/crm` | Employee leads, customers, follow-ups, tasks, interaction logs |
| `QuotationModule` | `/api/v1/quotations` | Quote builder, versioning, PDF generation, customer accept/modify |
| `BookingModule` | `/api/v1/bookings` | 24-state booking lifecycle, travellers, supplier reservations, vouchers |
| `PaymentModule` | `/api/v1/payments` | Payment order creation, signed webhook handler, refunds, invoices |
| `AdminModule` | `/api/v1/admin` | Staff, RBAC roles/permissions, CMS, media library, audit logs, reports |

---

## 2. Key Endpoint Contracts

### Public & Discovery
- `GET /api/v1/public/home` — CMS hero, featured destinations, published packages, villas, Cordelia highlight
- `GET /api/v1/public/search?destination=&from=&to=&adults=&children=&category=` — Enquiry-based catalogue search
- `GET /api/v1/public/destinations` & `GET /api/v1/public/destinations/:slug`
- `GET /api/v1/public/packages` & `GET /api/v1/public/packages/:slug`
- `GET /api/v1/public/villas` & `GET /api/v1/public/villas/:slug`
- `GET /api/v1/public/cruises/cordelia`
- `POST /api/v1/enquiries` — Creates `leads` record, returns `{ referenceNo, message }` (rate-limited)

### Customer Portal (`ROLE_CUSTOMER` + Ownership Guard)
- `GET /api/v1/customer/dashboard`
- `GET /api/v1/customer/quotations` & `POST /api/v1/customer/quotations/:id/respond` (`ACCEPT` | `REQUEST_MODIFICATION`)
- `GET /api/v1/customer/bookings` & `GET /api/v1/customer/bookings/:id`
- `POST /api/v1/customer/bookings/:id/payments/initiate` — Returns gateway order payload
- `GET /api/v1/customer/documents/:id/download` — Issues short-lived signed URL + logs `document_access_logs`
- `POST /api/v1/customer/bookings/:id/cancel-request` & `POST /api/v1/customer/bookings/:id/modify-request`

### Employee CRM (`ROLE_TRAVEL_CONSULTANT` / `ROLE_BOOKING_OPS` + Assignment Guard)
- `GET /api/v1/crm/leads`, `PATCH /api/v1/crm/leads/:id/assign`, `POST /api/v1/crm/leads/:id/notes`
- `POST /api/v1/quotations`, `PATCH /api/v1/quotations/:id`, `POST /api/v1/quotations/:id/send`
- `PATCH /api/v1/bookings/:id/status` — Validated against state-machine transition rules & role permissions
- `POST /api/v1/bookings/:id/supplier-reservations` — Records supplier confirmation ref

### Payments & Webhooks
- `POST /api/v1/payments/webhooks/:provider` — Verifies HMAC signature, enforces idempotency via `gateway_event_id`, updates `payment_transactions` & `bookings.paid_amount` inside a DB transaction.

---

## 3. Standard Error Format (RFC 7807-aligned)

```json
{
  "statusCode": 403,
  "error": "Forbidden",
  "message": "You do not have permission to access this booking.",
  "timestamp": "2026-12-24T04:17:00.000Z",
  "path": "/api/v1/crm/leads/123"
}
```
