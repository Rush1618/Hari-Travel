# Reference Website Audit — Hari Holiday Home

**Reference URL:** `https://www.hariholidayhome.com/`  
**Audit Date:** 2026-12-24  
**Audit Method:** Web search index inspection (`site:hariholidayhome.com` and targeted page queries). Live Chrome DevTools browser inspection was blocked because Chrome remote debugging (`DevToolsActivePort`) was unavailable in the local environment; interactive layout, button clickability, and form-submission tests remain marked for live verification.

---

## 1. Executive Summary

Hari Holiday Home is a Mumbai-based travel agency and tour operator offering:
- Customized domestic and international holiday packages.
- Private luxury villas, farmhouses, and holiday homes across India for family get-togethers and small celebrations.
- Cruise holiday packages (specifically featuring Cordelia Cruises).
- Flight/rail ticketing and hotel booking assistance.

The existing website is a traditional informational/brochure-style site with static/semi-static package listings, manual enquiry/booking flows, and policy pages. It lacks a unified Customer Portal ("My Trips"), Employee CRM, Quotation Builder, automated server-side payment verification, and structured CMS/inventory management.

---

## 2. Observed Business Identity & Contact Details

| Field | Observed Value | Verification Status |
| :--- | :--- | :--- |
| **Brand Name** | Hari Holiday Home | Confirmed |
| **Website** | `https://www.hariholidayhome.com/` | Confirmed |
| **Office Address** | 342, 3rd Floor, V Mall, Thakur Complex, Kandivali East, Mumbai – 400101, Maharashtra, India | **Needs Owner Confirmation** (verify suite/floor & current operating status before go-live) |
| **Phone / WhatsApp** | `+91 8975565876` | **Needs Owner Confirmation** |
| **Email** | `raj@hariholidayhome.com` | **Needs Owner Confirmation** |
| **Commencement Year** | Indexed pages mention **2015** | **Needs Owner Confirmation** (master brief notes conflicting commencement years across pages; must be verified before publishing) |

> [!WARNING]
> **Non-Negotiable Rule:** No contact details, office addresses, founding years, bank credentials, or GST/tax registration numbers from the legacy site may be published to production without explicit written sign-off from the business owner.

---

## 3. Observed Pages & Functional Inventory

### 3.1 Public Navigation & Core Pages

| Page / Section | Observed Purpose / Content | Status / Gaps |
| :--- | :--- | :--- |
| **Homepage** | Brand overview, domestic/international travel positioning, private luxury villas highlight, featured offers | Needs complete greenfield UX redesign, real search engine, and licensed photography |
| **General** | General travel information / category page | Unclear scope; replace with structured travel categories & trip-planning pages |
| **Destinations** | Categorized domestic & international destinations | Needs dedicated SEO-friendly dynamic pages per destination (`/destinations/[slug]`) |
| **About Us** | Company background (founded 2015), Mumbai base, customized tours & villas | Must verify founding year, story, and team/office details |
| **FAQ** | Trip selection, travel insurance, visa requirements, general booking policies | Needs structured, CMS-managed FAQ categories |
| **Get In Touch / Contact** | Office address, email, phone/WhatsApp, enquiry contact | Needs structured lead-capture form creating CRM leads with reference numbers |
| **Book Online** | Package checkout / online payment interface (terms mention UPI, cards, net banking, wallets, EMI) | **Requires Live Audit**; legacy manual payment/bank display must be replaced by verified payment gateway integration |
| **My Subscriptions** | Indexed as a user account/newsletter/subscription area; could not be inspected live | **Incomplete / Unverified**; replace with a full **My Trips** customer portal (confirm with owner if legacy subscription feature is needed) |

### 3.2 Destination & Package Pages Observed

- **Domestic Destinations:** Goa, Maharashtra (including Panchgani), Kashmir, Kerala (note: indexed as `"Kerela"` spelling typo on legacy page), Ladakh, Sikkim, Himachal Pradesh, Andaman and Nicobar, Rajasthan.
- **International Destinations:** Dubai, Maldives, Sri Lanka, Seychelles, Russia, Thailand, Singapore.
- **Cruises:** Cordelia Cruises.
- **Advertised Packages (to be seeded in `DRAFT / UNVERIFIED` state):**
  1. Goa Staycation Offer (`Goa Sta-cation`)
  2. Sikkim — Gangtok and Darjeeling Tour
  3. Panchgani Luxury 3 BHK Villa
  4. Magnificent Kerala
  5. Golden Temple and Vaishno Devi Trip

### 3.3 Legal & Policy Pages Observed

| Policy Page | Key Observed Terms | Rebuild Action |
| :--- | :--- | :--- |
| **Privacy Policy** | Hari Holiday Home acts as data controller; collects voluntary enquiry/registration data + cookies/usage data | Rewrite to align with India's **DPDP Act** (purpose-specific consent, data minimization, retention, deletion rights) |
| **Terms of Service** | Bonafide lawful use; no commercial redistribution; prices subject to fuel/season/supplier hikes; liability capped at amount paid | Review with legal counsel; separate Terms & Conditions from Booking/Cancellation terms |
| **Refund Policy** | Subject to supplier cancellation policies + bank/processing deductions; 15–45 day processing via NEFT/RTGS/cheque/card reversal; optional 24-month credit certificate; no refund for unutilized services | Preserve business rules as configurable policy templates, subject to owner confirmation; never promise automatic full refunds |

---

## 4. Visual, Layout & Technical Gaps (Desktop & Mobile)

1. **Responsive & Mobile Audit Pending:** Live visual inspection of desktop and 375px mobile viewports could not be executed due to unavailable Chrome DevTools remote debugging. The rebuild will enforce mobile-first responsive design from the ground up.
2. **Image Licensing Risk:** Legacy images must **not** be hotlinked or copied. All imagery in the new platform will come from owner-provided assets or properly licensed media stored in our private/CDN media library.
3. **Spelling & Content Inconsistencies:** Legacy copy contains inconsistencies (e.g., `"Kerela"`, `"Goa Sta-cation"`, conflicting dates). All copy will be standardized and CMS-managed.
4. **Security & Payment Risk:** Any manual amount entry or publicly displayed bank credentials on the legacy site must be eliminated in favor of server-verified payment orders and signed webhooks.
5. **No Backend Operations:** Legacy site lacks lead tracking, quotation versioning, supplier confirmation tracking, RBAC, and audit logging.

---

## 5. Risk Register (Phase 0)

| ID | Risk | Severity | Mitigation |
| :--- | :--- | :--- | :--- |
| R-01 | Unverified prices/inclusions published live | High | Seed all 5 initial packages as `DRAFT`; block publishing without owner approval |
| R-02 | Unverified contact/address/founding year | Medium | Store in CMS `site_settings` with `verified: false` flag until owner signs off |
| R-03 | Payment marked paid without server verification | Critical | Enforce signed webhook + server-side order verification + idempotency keys |
| R-04 | Unlicensed legacy images copied | High | Use placeholder/licensed assets only; enforce Media Library metadata & license field |
| R-05 | Unauthorized employee access to customer PII/docs | Critical | Enforce RBAC + resource-level ownership checks + signed, logged document URLs |
| R-06 | Claiming confirmed booking before supplier confirmation | High | Separate `PAYMENT_VERIFIED`, `SUPPLIER_CONFIRMATION_PENDING`, and `BOOKING_CONFIRMED` states |
