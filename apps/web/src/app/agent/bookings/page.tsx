'use client';

import { useEffect, useState } from 'react';
import { AgentShell } from '@/components/AgentShell';

interface BookingRow {
  id: string;
  bookingRef: string;
  status: string;
  totalAmountPaise: number;
  paidAmountPaise: number;
  customer: { fullName: string };
  supplierReservations: Array<{ id: string; supplierName: string; confirmationRef: string }>;
}

export default function AgentBookingsPage() {
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [supplierName, setSupplierName] = useState('');
  const [confirmationRef, setConfirmationRef] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [msg, setMsg] = useState('');

  function loadBookings() {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/crm/bookings`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then(setBookings)
      .catch(() => {});
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function addSupplierRef(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token || !selectedId) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/crm/bookings/${selectedId}/supplier-reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ supplierName, confirmationRef }),
    });
    if (res.ok) {
      setMsg('Supplier confirmation recorded.');
      setSupplierName('');
      setConfirmationRef('');
      loadBookings();
    }
  }

  async function confirmBooking(id: string) {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/crm/bookings/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ toStatus: 'BOOKING_CONFIRMED', reason: 'Supplier confirmation verified' }),
    });
    const j = await res.json();
    if (!res.ok) {
      setMsg(j.message || 'Transition blocked by booking state machine.');
      return;
    }
    setMsg('Booking confirmed.');
    loadBookings();
  }

  return (
    <AgentShell title="Bookings & supplier confirmations">
      {msg && <div className="mb-4 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">{msg}</div>}

      <div className="rounded-xl bg-white border border-[var(--border-default)] overflow-x-auto mb-6">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
            <tr>
              <th className="p-4 font-medium">Booking ref</th>
              <th className="p-4 font-medium">Customer</th>
              <th className="p-4 font-medium">Total / Paid</th>
              <th className="p-4 font-medium">Supplier refs</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-default)]">
            {bookings.length ? (
              bookings.map((b) => (
                <tr key={b.id}>
                  <td className="p-4 font-mono text-xs font-medium">{b.bookingRef}</td>
                  <td className="p-4">{b.customer?.fullName}</td>
                  <td className="p-4 tabular-nums">
                    ₹{(b.totalAmountPaise / 100).toLocaleString('en-IN')} / ₹{(b.paidAmountPaise / 100).toLocaleString('en-IN')}
                  </td>
                  <td className="p-4 text-xs font-mono">
                    {b.supplierReservations.length
                      ? b.supplierReservations.map((s) => `${s.supplierName}:${s.confirmationRef}`).join(', ')
                      : 'Pending'}
                  </td>
                  <td className="p-4 font-mono text-xs">{b.status}</td>
                  <td className="p-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedId(b.id)}
                      className="px-2.5 py-1.5 rounded border border-[var(--border-default)] text-xs"
                    >
                      Add supplier ref
                    </button>
                    {b.status === 'SUPPLIER_CONFIRMED' && (
                      <button
                        type="button"
                        onClick={() => confirmBooking(b.id)}
                        className="px-2.5 py-1.5 rounded bg-[var(--brand-primary)] text-white text-xs"
                      >
                        Confirm booking
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="p-6 text-center text-[var(--text-secondary)]">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedId && (
        <form onSubmit={addSupplierRef} className="max-w-lg rounded-xl bg-white border border-[var(--border-default)] p-5 space-y-3">
          <h2 className="font-semibold text-base">Record supplier confirmation</h2>
          <input required value={supplierName} onChange={(e) => setSupplierName(e.target.value)} placeholder="Supplier / Hotel / Cruise name" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
          <input required value={confirmationRef} onChange={(e) => setConfirmationRef(e.target.value)} placeholder="Supplier confirmation reference" className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
          <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium">
            Save supplier confirmation
          </button>
        </form>
      )}
    </AgentShell>
  );
}
