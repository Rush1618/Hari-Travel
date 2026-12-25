# Complete Platform Sitemap — Hari Holiday Home

## 1. Public Website (`/`)

| Route | Page Name | Purpose |
| :--- | :--- | :--- |
| `/` | Home | Cinematic hero, travel search engine, popular destinations, featured holidays, villas showcase, Cordelia Cruises highlight, about, why choose us, testimonials (labelled demo until live), travel inspiration, custom enquiry form |
| `/about` | About Us | Company story, services overview (commencement year shown only after owner verification) |
| `/destinations` | All Destinations | Filterable directory (Domestic/International, budget, season, category) |
| `/destinations/domestic` | Domestic Holidays | Curated India destinations |
| `/destinations/international` | International Holidays | Curated international destinations |
| `/destinations/[slug]` | Destination Details | Hero, overview, best season, attractions, experiences, packages, accommodations, gallery, FAQs, enquiry CTA |
| `/packages` | Holiday Packages | Searchable/filterable package catalogue + comparison tray |
| `/packages/[slug]` | Package Details | Gallery, overview, price unit clarity, itinerary, inclusions/exclusions, cancellation terms, similar packages, enquiry & book now |
| `/packages/compare` | Compare Packages | Side-by-side comparison using consistent pricing units |
| `/villas` | Villas & Holiday Homes | Searchable villa/bungalow/holiday home directory |
| `/villas/[slug]` | Villa Details | Gallery, bedrooms/capacity, amenities, pool/pet/parking rules, seasonal pricing, enquiry |
| `/farmhouses` | Farmhouse & Group Stays | Group accommodation, family celebrations, weekend stays |
| `/cruises` | Cruise Holidays | Cruise overview & supplier offerings |
| `/cruises/cordelia` | Cordelia Cruises | Dedicated Cordelia Cruises showcase, cabin categories, enquiry/request availability |
| `/custom-trip` | Customized Trip Planning | Multi-step custom trip planner + optional AI itinerary idea generator (clearly marked as suggestions) |
| `/themes/family` | Family Holidays | Family-focused curated packages |
| `/themes/honeymoon` | Honeymoon Packages | Romantic & honeymoon escapes |
| `/themes/adventure` | Adventure Holidays | Adventure & mountain expeditions |
| `/themes/weekend-getaways` | Weekend Getaways | Short-haul weekend breaks & villas |
| `/themes/group-tours` | Group Tours | Group & corporate/family tours |
| `/payment-info` | EMI & Payment Information | Supported payment methods (shown only as supported by active gateway) |
| `/faq` | FAQ | Categorized searchable FAQs |
| `/contact` | Contact Us | Verified office details, map, support channels |
| `/enquire` | Enquire Now | Dedicated general/custom travel enquiry form |
| `/book` | Book Online | Guided booking checkout & quotation payment flow |
| `/login` | Login | Customer & staff login (email/mobile + OTP / password + MFA for staff) |
| `/register` | Registration | Customer account registration with DPDP consent |
| `/legal/privacy-policy` | Privacy Policy | DPDP-compliant privacy notice |
| `/legal/terms` | Terms and Conditions | Platform & booking terms |
| `/legal/cancellation-policy` | Cancellation Policy | Supplier-linked cancellation rules |
| `/legal/refund-policy` | Refund Policy | Refund timelines & processing rules |
| `/support` | Grievance & Customer Support | Support ticket submission & grievance officer info |

---

## 2. Customer Portal (`/my-trips`)

| Route | Section | Purpose |
| :--- | :--- | :--- |
| `/my-trips` | Dashboard | Upcoming trips, active bookings, pending quotes, payments due, notifications |
| `/my-trips/profile` | My Profile | Personal info, saved co-travellers, communication preferences, DPDP consent |
| `/my-trips/enquiries` | My Enquiries | Submitted enquiries & reference numbers |
| `/my-trips/quotations` | My Quotations | View itemized quotes, accept or request modifications |
| `/my-trips/bookings` | My Bookings | Booking list with status, paid/remaining balances |
| `/my-trips/bookings/[id]` | Booking Details | Full itinerary, supplier status, payments, modification & cancellation requests |
| `/my-trips/payments` | My Payments | Payment history, pending balance payment links, receipts/invoices |
| `/my-trips/documents` | My Travel Documents | Download confirmed vouchers, itineraries, invoices |
| `/my-trips/itineraries` | My Itineraries | Day-by-day trip plans |
| `/my-trips/requests` | Modification & Cancellation Requests | Track status of submitted requests |
| `/my-trips/support` | Support | Create & track support tickets |
| `/my-trips/notifications` | Notifications | Alerts for quotes, payments, supplier confirmations |
| `/my-trips/security` | Account Security | Password, OTP/MFA settings, active sessions |

---

## 3. Employee / Travel Agent CRM (`/agent`)

| Route | Section | Purpose |
| :--- | :--- | :--- |
| `/agent` | Overview | Live metrics: new leads, pending follow-ups, quotes in prep/sent, pending payments, supplier confirmations |
| `/agent/leads` | Leads | Search, filter, sort, assign, status updates, follow-up scheduling |
| `/agent/customers` | Customers | Assigned customer directory, register customer, interaction history |
| `/agent/enquiries` | Enquiries | Incoming website/custom/villa/cruise enquiries |
| `/agent/quotations` | Quotations | Visual quotation builder (items, taxes, discounts, deposit, branded PDF) |
| `/agent/itineraries` | Custom Itineraries | Day-by-day itinerary builder |
| `/agent/packages` | Packages | View/manage package details for quoting |
| `/agent/villas` | Villa Bookings | Manage villa & celebration enquiries |
| `/agent/cruises` | Cruise Bookings | Manage Cordelia & cruise enquiries |
| `/agent/bookings` | Active Bookings | Manage booking lifecycle, supplier confirmations |
| `/agent/payments` | Payments | Track payment status & send payment links (permission-scoped) |
| `/agent/suppliers` | Suppliers | Coordinate supplier reservations & confirmation references |
| `/agent/follow-ups` | Follow-ups | Calendar, overdue reminders, WhatsApp/call/email logs |
| `/agent/tasks` | Tasks | Personal & assigned operational tasks |
| `/agent/reports` | Reports | Agent-level conversion & booking reports |

---

## 4. Administrator Dashboard (`/admin`)

| Route | Section | Purpose |
| :--- | :--- | :--- |
| `/admin` | Business Overview | Gross booking value vs collected payments vs recognized revenue, employee & product performance |
| `/admin/employees` | Employees | Create/invite/deactivate staff, assign managers & leads |
| `/admin/roles` | Roles & Permissions | RBAC role definitions & resource permission matrix |
| `/admin/customers` | Customers | Full customer directory & assignment oversight |
| `/admin/destinations` | Destinations | Create/edit destinations, seasons, attractions, SEO, publish toggle |
| `/admin/packages` | Travel Packages | Full package CRUD, itineraries, pricing units, validity, publish toggle |
| `/admin/villas` | Villas & Properties | Property CRUD, amenities, rules, nightly/seasonal pricing, suppliers |
| `/admin/cruises` | Cruise Products | Cruise ships, departures, cabin categories, suppliers |
| `/admin/suppliers` | Suppliers | Supplier directory, contracts, reservation tracking |
| `/admin/bookings` | Booking Management | All bookings, employee allocation, status overrides, internal notes |
| `/admin/quotations` | Quote Management | Audit all quotations & versions |
| `/admin/payments` | Payment Management | Transactions, webhook logs, reconciliation, refund approvals, invoices |
| `/admin/offers` | Discounts & Offers | Promo codes, seasonal offers, validity rules |
| `/admin/cms` | Website CMS | Homepage hero, sections, About, Contact, Footer, Policies |
| `/admin/media` | Media Library | Upload, alt text, captions, categories, WebP/AVIF derivatives |
| `/admin/faqs` | FAQs | Manage categorized FAQs |
| `/admin/reviews` | Reviews | Manage verified customer reviews (permission & verification flags) |
| `/admin/reports` | Reports | Sales, booking, financial, tax, and employee analytics |
| `/admin/support` | Customer Support | Ticket queue, SLA & resolution oversight |
| `/admin/audit-logs` | Audit Logs | Immutable security, document access, and state-change logs |
| `/admin/settings` | System Settings | Payment gateway mode, notification templates, retention policies |
