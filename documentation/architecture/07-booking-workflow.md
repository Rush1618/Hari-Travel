# Booking Workflow & State Machine — Hari Holiday Home

## 1. 24-State Booking Lifecycle

Every booking reference follows the collision-safe format `HHH-YYYY-NNNNNN` (e.g., `HHH-2026-000001`) backed by a PostgreSQL sequence. Every state transition is persisted in `booking_status_history` with `from_status`, `to_status`, `changed_by_user_id`, `reason`, and `created_at`.

```mermaid
stateDiagram-v2
    [*] --> NEW_ENQUIRY
    NEW_ENQUIRY --> LEAD_CREATED
    LEAD_CREATED --> CONTACTED
    CONTACTED --> REQUIREMENTS_PENDING
    REQUIREMENTS_PENDING --> QUOTE_PREPARATION
    QUOTE_PREPARATION --> QUOTE_SENT
    QUOTE_SENT --> CUSTOMER_REVIEW
    CUSTOMER_REVIEW --> MODIFICATION_REQUESTED
    MODIFICATION_REQUESTED --> QUOTE_PREPARATION
    CUSTOMER_REVIEW --> QUOTE_ACCEPTED
    QUOTE_ACCEPTED --> AWAITING_PAYMENT
    AWAITING_PAYMENT --> PAYMENT_PENDING
    PAYMENT_PENDING --> PAYMENT_VERIFIED : Signed Webhook Verified
    PAYMENT_VERIFIED --> SUPPLIER_CONFIRMATION_PENDING
    SUPPLIER_CONFIRMATION_PENDING --> SUPPLIER_CONFIRMED : Supplier Ref Recorded
    SUPPLIER_CONFIRMED --> BOOKING_CONFIRMED
    BOOKING_CONFIRMED --> TRAVEL_DOCUMENTS_READY
    TRAVEL_DOCUMENTS_READY --> TRAVEL_IN_PROGRESS
    TRAVEL_IN_PROGRESS --> COMPLETED

    QUOTE_SENT --> EXPIRED
    QUOTE_ACCEPTED --> REJECTED
    BOOKING_CONFIRMED --> CANCELLATION_REQUESTED
    CANCELLATION_REQUESTED --> CANCELLATION_APPROVED
    CANCELLATION_APPROVED --> REFUND_PROCESSING
    REFUND_PROCESSING --> REFUNDED
```

---

## 2. Critical Business Guards

1. **No Auto-Confirmation on Payment:** Receiving a verified payment transitions the booking to `PAYMENT_VERIFIED` → `SUPPLIER_CONFIRMATION_PENDING`, **never** directly to `BOOKING_CONFIRMED`.
2. **Supplier Confirmation Gate:** `BOOKING_CONFIRMED` requires at least one verified `supplier_reservations` record with a supplier confirmation reference number.
3. **Voucher Issuance Gate:** Confirmed reservation vouchers (`travel_documents`) can only be marked customer-downloadable after `SUPPLIER_CONFIRMED` / `BOOKING_CONFIRMED`.
4. **Server-Side Payment Verification:** `PAYMENT_VERIFIED` can **only** be triggered by a verified payment gateway webhook or server-to-server gateway query—never by frontend redirect parameters.
5. **Cancellation & Refund Gate:** `CANCELLATION_APPROVED` and `REFUND_PROCESSING` require Finance Executive or Admin authorization, calculating deductions strictly from supplier terms and processing fees.
