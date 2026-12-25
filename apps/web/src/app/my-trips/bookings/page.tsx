'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CustomerShell } from '@/components/CustomerShell';

interface BookingItem {
  id: string;
  bookingRef: string;
  bookingType: string;
  status: string;
  totalAmountPaise: number;
  paidAmountPaise: number;
  balanceAmountPaise: number;
}

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<BookingItem[]>([]);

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
    <CustomerShell title="My bookings">
      <div className="rounded-xl bg-white border border-[var(--border-default)] overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
            <tr>
              <th className="p-4 font-medium">Booking ref</th>
              <th className="p-4 font-medium">Type</th>
              <th className="p-4 font-medium">Total</th>
              <th className="p-4 font-medium">Paid</th>
              <th className="p-4 font-medium">Balance</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-default)]">
            {bookings.length ? (
              bookings.map((b) => (
                <tr key={b.id}>
                  <td className="p-4 font-mono text-xs font-medium">{b.bookingRef}</td>
                  <td className="p-4">{b.bookingType}</td>
                  <td className="p-4 tabular-nums">₹{(b.totalAmountPaise / 100).toLocaleString('en-IN')}</td>
                  <td className="p-4 tabular-nums">₹{(b.paidAmountPaise / 100).toLocaleString('en-IN')}</td>
                  <td className="p-4 tabular-nums">₹{(b.balanceAmountPaise / 100).toLocaleString('en-IN')}</td>
                  <td className="p-4 font-mono text-xs">{b.status}</td>
                  <td className="p-4">
                    <Link href={`/my-trips/bookings/${b.id}`} className="text-[var(--brand-primary)] font-medium hover:underline">
                      View
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="p-6 text-center text-[var(--text-secondary)]">
                  No bookings yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </CustomerShell>
  );
}
