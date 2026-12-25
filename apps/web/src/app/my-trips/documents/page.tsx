'use client';

import { CustomerShell } from '@/components/CustomerShell';

export default function MyDocumentsPage() {
  return (
    <CustomerShell title="Travel documents">
      <div className="rounded-xl bg-white border border-[var(--border-default)] p-6 text-sm text-[var(--text-secondary)] space-y-2">
        <p className="font-medium text-[var(--text-primary)]">Confirmed vouchers, itineraries &amp; invoices</p>
        <p>
          Confirmed reservation vouchers and invoices appear here once your payment is verified and supplier confirmations are recorded. All document downloads use time-limited signed links and are audit-logged.
        </p>
      </div>
    </CustomerShell>
  );
}
