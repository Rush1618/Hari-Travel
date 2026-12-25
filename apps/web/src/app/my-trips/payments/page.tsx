'use client';

import { useEffect, useState } from 'react';
import { CustomerShell } from '@/components/CustomerShell';

interface BookingPaymentSummary {
  id: string;
  bookingRef: string;
  totalAmountPaise: number;
  paidAmountPaise: number;
  balanceAmountPaise: number;
  status: string;
}

export default function MyPaymentsPage() {
  const [bookings, setBookings] = useState<BookingPaymentSummary[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/customer/bookings`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then(setBookings)
      .catch(() => {});
  }, []);

  return (
    <CustomerShell title="My payments">
      <div className="rounded-xl bg-white border border-[var(--border-default)] p-6 space-y-4">
        <p className="text-sm text-[var(--text-secondary)]">
          Payments are processed via verified gateway orders and confirmed via signed server-side webhooks.
        </p>
        <div className="divide-y divide-[var(--border-default)]">
          {bookings.length ? (
            bookings.map((b) => (
              <div key={b.id} className="py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-mono font-medium">{b.bookingRef}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{b.status}</p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="font-medium">Paid: ₹{(b.paidAmountPaise / 100).toLocaleString('en-IN')}</p>
                  <p className="text-xs text-[var(--text-secondary)]">Balance: ₹{(b.balanceAmountPaise / 100).toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">No payment records found.</p>
          )}
        </div>
      </div>
    </CustomerShell>
  );
}
