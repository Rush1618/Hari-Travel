# Database ER Diagram & Schema Architecture — Hari Holiday Home

**Engine:** PostgreSQL 16+  
**ORM / Migrations:** Prisma (versioned SQL migrations in `database/migrations`)

---

## 1. Entity-Relationship Diagram (Core Domains)

```mermaid
erDiagram
    users ||--o| customer_profiles : has
    users ||--o| employee_profiles : has
    users ||--o{ user_roles : assigned
    roles ||--o{ user_roles : granted
    roles ||--o{ role_permissions : has
    permissions ||--o{ role_permissions : belongs_to

    destinations ||--o{ packages : contains
    destinations ||--o{ properties : hosts
    packages ||--o{ package_itineraries : has
    packages ||--o{ package_prices : priced_by

    leads ||--o{ quotations : generates
    customers ||--o{ leads : submits
    customers ||--o{ bookings : places
    employee_profiles ||--o{ leads : assigned_to

    quotations ||--o{ quotation_items : contains
    quotations ||--o| bookings : converts_to

    bookings ||--o{ booking_travellers : includes
    bookings ||--o{ booking_items : reserves
    bookings ||--o{ booking_status_history : tracks
    bookings ||--o{ supplier_reservations : confirmed_by
    bookings ||--o{ payment_orders : billed_via
    bookings ||--o{ travel_documents : attaches

    payment_orders ||--o{ payment_transactions : settles
    payment_orders ||--o{ refunds : refunds
    payment_orders ||--o| invoices : generates
```

---

## 2. Domain Table Inventory (Normalized Schema)

### 2.1 Identity & Organization
- `users` (`id`, `email`, `phone`, `password_hash`, `mfa_enabled`, `mfa_secret_enc`, `is_active`, `created_at`, `updated_at`)
- `customer_profiles` (`id`, `user_id`, `full_name`, `preferred_city`, `dpdp_consent_at`, `marketing_opt_in`, `created_at`)
- `employee_profiles` (`id`, `user_id`, `employee_code`, `full_name`, `department`, `manager_id`, `is_active`)
- `organizations`, `branches` (for Mumbai HQ & future branches)
- `roles`, `permissions`, `role_permissions`, `user_roles`, `sessions`

### 2.2 Destinations & Catalogue
- `destinations` (`id`, `slug`, `name`, `scope` [`DOMESTIC` | `INTERNATIONAL`], `country`, `state`, `short_intro`, `overview`, `best_season`, `is_published`, `seo_title`, `seo_description`)
- `destination_categories`, `destination_images`, `destination_attractions`, `destination_faqs`
- `packages` (`id`, `slug`, `name`, `destination_id`, `departure_city`, `category`, `nights`, `days`, `price_amount`, `price_unit`, `availability_source`, `status` [`DRAFT` | `UNVERIFIED` | `PUBLISHED` | `ARCHIVED`], `owner_verified_at`)
- `package_versions`, `package_images`, `package_itineraries`, `package_inclusions`, `package_exclusions`, `package_departure_dates`, `package_prices`, `package_availability`

### 2.3 Villas & Cruise Products
- `properties` (`id`, `slug`, `name`, `destination_id`, `property_type`, `bedrooms`, `bathrooms`, `max_guests`, `has_pool`, `pet_friendly`, `has_parking`, `check_in_time`, `check_out_time`, `base_price_per_night`, `min_stay_nights`, `status`)
- `property_images`, `property_amenities`, `property_rules`, `property_pricing`, `property_availability`, `property_suppliers`
- `cruise_products`, `cruise_departures`, `cruise_cabin_types`, `cruise_pricing`, `cruise_suppliers`

### 2.4 CRM, Quotations & Bookings
- `leads` (`id`, `reference_no`, `customer_id`, `assigned_employee_id`, `source`, `destination_text`, `departure_city`, `check_in_date`, `check_out_date`, `adults`, `children`, `accommodation_type`, `budget_range`, `category`, `status`, `next_follow_up_at`, `created_at`)
- `customers`, `customer_interactions`, `follow_ups`, `tasks`, `employee_assignments`
- `quotations` (`id`, `quote_number`, `lead_id`, `customer_id`, `created_by_employee_id`, `version`, `valid_until`, `currency`, `subtotal`, `discount_total`, `tax_total`, `grand_total`, `deposit_amount`, `status`, `pdf_document_key`)
- `quotation_items`, `quotation_versions`, `quotation_documents`, `quotation_status_history`
- `bookings` (`id`, `booking_ref` [`HHH-YYYY-NNNNNN`], `customer_id`, `quotation_id`, `assigned_employee_id`, `booking_type`, `status` [24-state enum], `travel_start_date`, `travel_end_date`, `total_amount`, `paid_amount`, `balance_amount`, `currency`, `created_at`)
- `booking_travellers`, `booking_items`, `booking_status_history`, `supplier_reservations`, `travel_documents`

### 2.5 Payments, Communication, CMS & Auditing
- `payment_orders` (`id`, `booking_id`, `gateway`, `gateway_order_id`, `idempotency_key`, `amount`, `currency`, `payment_type` [`ADVANCE` | `BALANCE` | `FULL`], `status`)
- `payment_transactions`, `payment_webhook_events`, `refunds`, `invoices`, `reconciliation_records`
- `notifications`, `email_logs`, `message_logs`, `support_tickets`, `support_replies`
- `website_pages`, `content_blocks`, `homepage_sections`, `faqs`, `testimonials` (`is_demo` flag), `media_assets` (`license_source`), `seo_metadata`, `banners`, `offers`
- `audit_logs`, `security_events`, `document_access_logs`, `consent_records`

---

## 3. Indexing, Retention & Backup Strategy

- **Indexes:** Unique indexes on `users(email)`, `bookings(booking_ref)`, `leads(reference_no)`, `payment_orders(idempotency_key)`; composite B-tree indexes on `leads(assigned_employee_id, status)`, `bookings(customer_id, status)`, `booking_status_history(booking_id, created_at)`.
- **No Sensitive Card Data:** Zero CVV, PIN, or full PAN storage; only gateway transaction references.
- **Retention & Backups:** Daily automated encrypted PostgreSQL snapshots + WAL archiving (30-day point-in-time recovery). Identity documents auto-purged post-trip completion per DPDP retention schedule unless legally required for tax/audit records.
