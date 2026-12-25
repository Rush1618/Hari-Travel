# Business Requirements Document (BRD) — Hari Holiday Home

**Project:** Hari Holiday Home Full-Stack Travel Platform  
**Market:** India (Primary, INR `₹`) & International Travel  
**Architecture:** Modular Monolith (Next.js + NestJS + PostgreSQL)

---

## 1. Business Objectives

1. **Modernize Brand & Discovery:** Replace the static brochure website with an immersive, mobile-first travel discovery platform preserving domestic tours, international tours, private villas/farmhouses, and Cordelia Cruises.
2. **Capture & Convert Leads:** Route every search, package enquiry, villa request, and custom trip request into a structured CRM lead with an immediate reference number and agent assignment.
3. **Streamline Quoting & Booking:** Enable travel consultants to build itemized, versioned quotations and branded PDFs, and allow customers to review, accept, and pay online via their **My Trips** portal.
4. **Enforce Financial & Operational Integrity:** Separate enquiry, quotation, payment verification, supplier confirmation, and final booking confirmation so no trip is marked confirmed before supplier sign-off and server-verified payment.
5. **Ensure Security & Privacy Compliance:** Enforce RBAC, resource-level access control, signed payment webhooks, encrypted/private document storage, and DPDP-compliant consent management.

---

## 2. Core Functional Requirements

### FR-1: Public Discovery & Search
- **FR-1.1:** Dynamic destination pages (`/destinations/[slug]`) with SEO metadata, attractions, best seasons, packages, accommodations, and FAQs.
- **FR-1.2:** Travel search engine filtering by destination, departure city, dates, travellers (adults/children/rooms), and category. When real-time supplier inventory is not connected, results must be clearly labelled as **enquiry-based recommendations**.
- **FR-1.3:** Package catalogue with explicit pricing units (`PER_PERSON`, `PER_COUPLE`, `PER_ROOM`, `PER_NIGHT`, `PER_BOOKING`, `STARTING_FROM`, `CUSTOM_QUOTE`) and side-by-side comparison.
- **FR-1.4:** Dedicated **Villas & Holiday Homes** directory supporting property filters (bedrooms, capacity, pool, pets, parking, occasion) and celebration/group stay enquiries.
- **FR-1.5:** Dedicated **Cruise Holidays** module featuring Cordelia Cruises with cabin categories and availability request workflow.
- **FR-1.6:** **Custom Trip Planner** capturing traveller preferences, budget, and interests, with optional AI-assisted itinerary suggestions clearly labelled as non-binding ideas.

### FR-2: Customer Portal ("My Trips")
- **FR-2.1:** Customer registration/login with email/mobile OTP verification and explicit DPDP privacy consent.
- **FR-2.2:** Dashboard showing upcoming trips, active bookings, pending quotations, due payments, and notifications.
- **FR-2.3:** Quotation review: accept quote or request modifications with version history.
- **FR-2.4:** Booking tracking: view full 24-state lifecycle, supplier confirmation status, payment ledger, and co-travellers (passport/ID collected only when required for international/cruise/flight bookings).
- **FR-2.5:** Secure downloads for confirmed vouchers, itineraries, and invoices.
- **FR-2.6:** Self-service modification requests, cancellation requests, and support tickets.

### FR-3: Employee / Travel Agent CRM
- **FR-3.1:** Lead management table with search, filtering, sorting, pagination, assignment, notes, and follow-up scheduling.
- **FR-3.2:** Visual **Quotation Builder** supporting line items (hotels, villas, transport, flights, activities, meals, transfers, service fees), taxes, discounts, deposit calculation, and PDF export.
- **FR-3.3:** Booking & supplier coordination: record supplier reservation IDs, upload confirmed vouchers, and transition booking states per authorization rules.
- **FR-3.4:** Follow-up calendar, task list, and communication logs (email, WhatsApp click-to-chat / approved API templates).

### FR-4: Administrator & Finance Control Panel
- **FR-4.1:** Staff & RBAC management across 8 defined roles.
- **FR-4.2:** Full CMS for destinations, packages, villas, cruises, homepage sections, FAQs, offers, policies, and media library.
- **FR-4.3:** Finance module: payment orders, webhook verification logs, reconciliation, refund approval workflow, and invoice PDF generation (GST treatment configurable per owner confirmation).
- **FR-4.4:** Real-data analytics distinguishing **Gross Booking Value**, **Collected Payments**, and **Recognized Revenue**.
- **FR-4.5:** Immutable audit logs for authentication, role changes, booking state transitions, payments, refunds, and sensitive document access.

---

## 3. Non-Functional Requirements

| Category | Requirement |
| :--- | :--- |
| **Performance** | SSR/ISR for public SEO pages; WebP/AVIF optimized images; indexed PostgreSQL queries; Core Web Vitals target: LCP < 2.5s, CLS < 0.1 |
| **Security** | Argon2/bcrypt password hashing, MFA for staff/admin, HTTPS/TLS, rate limiting, signed payment webhooks, idempotency keys, no stored CVV/card data, private signed URLs for documents |
| **Privacy (DPDP)** | Purpose-specific consent records, data minimization (no passport at enquiry stage), customer data export/deletion workflows, configurable retention policies |
| **Reliability** | Collision-safe booking references (`HHH-YYYY-NNNNNN`), transactional DB updates, automated PostgreSQL backups & tested recovery procedures |
| **Honesty & Accuracy** | Zero fabricated prices, dates, testimonials, certifications, or live availability claims |
