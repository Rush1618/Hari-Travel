# Development Roadmap — Hari Holiday Home

## Phase Status

| Phase | Name | Key Deliverables | Status |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Research & Audit | Reference website audit, feature/content inventory, risk register | **Completed** (live browser verification pending Chrome DevTools) |
| **Phase 1** | Product & UX Design | Complete sitemap, BRD, UI/UX design system | **Completed** |
| **Phase 2** | System Architecture | ER diagram & DB schema, API architecture, 24-state workflow, RBAC matrix | **Completed** |
| **Phase 3** | Foundation | Monorepo (`apps/web`, `apps/api`, `packages/*`), PostgreSQL + Prisma schema & migrations, Auth (JWT/OTP/MFA), RBAC guards, Audit logging, Docker Compose | **Next** |
| **Phase 4** | Public Website | Responsive Navbar/Footer, Cinematic Hero & Search, Destinations (`/destinations/[slug]`), Packages & Comparison, Villas & Farmhouses, Cordelia Cruises, Custom Trip Planner, Legal/FAQ/Contact, SEO | Pending |
| **Phase 5** | Customer Portal | `/my-trips` dashboard, profile, enquiries, quote review/accept, bookings, payment initiation, documents, support tickets | Pending |
| **Phase 6** | Employee CRM | `/agent` dashboard, leads table, follow-ups/tasks, visual quotation builder + PDF, supplier coordination | Pending |
| **Phase 7** | Administration & CMS | `/admin` overview, staff/RBAC, package/destination/villa/cruise CRUD, CMS, media library, finance & refunds, reports, audit logs | Pending |
| **Phase 8** | Integrations | Payment gateway (Razorpay/Cashfree sandbox + webhook verification), Email (SMTP/Resend), WhatsApp click-to-chat / Business API interface, PDF generator | Pending |
| **Phase 9** | QA & Security | Unit tests (pricing, state machine, RBAC), integration tests, E2E scenarios A–H, security/IDOR checks | Pending |
| **Phase 10** | Production Launch | Owner verification of contact/pricing/legal details, live gateway keys, production Docker/cloud deploy, monitoring & backups | Pending |
