# Role and Permission System (RBAC + Resource Ownership)

## 1. Defined Roles

| Role | Scope & Responsibility |
| :--- | :--- |
| `SUPER_ADMIN` | Full system access, role/permission config, audit logs, system settings |
| `BUSINESS_MANAGER` | Oversight of all leads, bookings, staff performance, pricing, and reports |
| `TRAVEL_CONSULTANT` | Manage assigned leads/customers, build quotations, coordinate trips |
| `BOOKING_OPERATIONS` | Coordinate supplier confirmations, upload vouchers, manage active bookings |
| `FINANCE_EXECUTIVE` | Payment reconciliation, invoice generation, refund approvals, financial reports |
| `CUSTOMER_SUPPORT` | Handle support tickets, modification/cancellation intake, basic booking view |
| `CONTENT_MANAGER` | Manage destinations, packages, villas, cruises, FAQs, CMS, media library |
| `AUDITOR` | Read-only access to audit logs, financial records, and security events |
| `CUSTOMER` | Self-service access to own profile, enquiries, quotes, bookings, payments, documents |

---

## 2. Permission Matrix (Summary)

| Resource / Action | Super Admin | Business Mgr | Travel Consultant | Booking Ops | Finance Exec | Support | Content Mgr | Auditor | Customer |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Leads (View/Edit)** | All | All | Assigned Only | Read All | — | Read | — | Read | Own |
| **Quotations (Create/Send)** | All | All | Assigned Only | — | — | — | — | Read | View Own / Respond |
| **Bookings (State Change)** | All | All | Pre-Payment | Supplier/Docs | Cancel/Refund | — | — | Read | Request Cancel/Mod |
| **Customer ID/Passport Docs** | Audited | Audited | Assigned (if req) | Assigned (if req) | **Denied** | **Denied** | — | — | Own |
| **Payments & Refunds** | All | View | View Assigned | View | Full + Approve Refund | View | — | Read | Pay Own / View |
| **CMS / Packages / Villas** | All | All | Read | Read | — | — | Full | Read | Public Published |
| **Employees & Roles** | Full | Manage Staff | — | — | — | — | — | Read | — |
| **Audit & Security Logs** | Read | Read | — | — | — | — | — | Read | — |

---

## 3. Enforcement Rules

1. **Zero IDOR:** Every endpoint checks both the user's role permission **and** resource ownership (`customer_id === user.customerId` or `assigned_employee_id === user.employeeId`). Unauthorized access attempts return `403 Forbidden` and write a `security_events` record.
2. **Staff MFA:** All internal staff roles (`SUPER_ADMIN` through `AUDITOR`) require MFA on login.
3. **Document Access Logging:** Every download of a customer passport, invoice, or voucher logs `user_id`, `document_id`, `ip_address`, and `timestamp` in `document_access_logs`.
