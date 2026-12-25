'use client';

import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/AdminShell';

interface AdminBookingRow {
  id: string;
  bookingRef: string;
  status: string;
  totalAmountPaise: number;
  paidAmountPaise: number;
  balanceAmountPaise: number;
  customer: { fullName: string };
  assignedEmployee?: { fullName: string } | null;
  paymentOrders: Array<{ id: string; gateway: string; gatewayOrderId: string | null; amountPaise: number; status: string }>;
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<AdminBookingRow[]>([]);
  const [msg, setMsg] = useState('');

  function loadBookings() {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/admin/bookings`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then(setBookings)
      .catch(() => {});
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function verifyManual(orderId: string, approve: boolean) {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/payments/manual/${orderId}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ approve }),
    });
    if (res.ok) {
      setMsg(approve ? 'Manual payment verified and booking updated.' : 'Manual payment rejected.');
      loadBookings();
    }
  }

  return (
    <AdminShell title="Bookings & manual payment verification">
      {msg && <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-900">{msg}</div>}
      <div className="rounded-xl bg-white border border-[var(--border-default)] overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
            <tr>
              <th className="p-4 font-medium">Booking ref</th>
              <th className="p-4 font-medium">Customer</th>
              <th className="p-4 font-medium">Total / Paid / Balance</th>
              <th className="p-4 font-medium">Manual payments</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-default)]">
            {bookings.length ? (
              bookings.map((b) => (
                <tr key={b.id}>
                  <td className="p-4 font-mono text-xs">{b.bookingRef}</td>
                  <td className="p-4">
                    <p className="font-medium">{b.customer?.fullName}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{b.assignedEmployee?.fullName || 'Unassigned'}</p>
                  </td>
                  <td className="p-4 tabular-nums text-xs">
                    ₹{(b.totalAmountPaise / 100).toLocaleString('en-IN')} / ₹{(b.paidAmountPaise / 100).toLocaleString('en-IN')} / ₹{(b.balanceAmountPaise / 100).toLocaleString('en-IN')}
                  </td>
                  <td className="p-4 space-y-2">
                    {b.paymentOrders
                      .filter((p) => p.status === 'PENDING_VERIFICATION')
                      .map((p) => (
                        <div key={p.id} className="flex items-center gap-2 text-xs">
                          <span className="font-mono">{p.gateway} ({p.gatewayOrderId}) ₹{(p.amountPaise / 100).toLocaleString('en-IN')}</span>
                          <button type="button" onClick={() => verifyManual(p.id, true)} className="px-2 py-1 rounded bg-[var(--brand-primary)] text-white">
                            Verify
                          </button>
                          <button type="button" onClick={() => verifyManual(p.id, false)} className="px-2 py-1 rounded border border-red-300 text-red-700">
                            Reject
                          </button>
                        </div>
                      ))}
                    {!b.paymentOrders.some((p) => p.status === 'PENDING_VERIFICATION') && (
                      <span className="text-xs text-[var(--text-muted)]">None pending</span>
                    )}
                  </td>
                  <td className="p-4 font-mono text-xs">{b.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-6 text-center text-[var(--text-secondary)]">
                  No bookings recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
