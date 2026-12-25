'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { CustomerShell } from '@/components/CustomerShell';

interface BookingDetail {
  id: string;
  bookingRef: string;
  status: string;
  totalAmountPaise: number;
  paidAmountPaise: number;
  balanceAmountPaise: number;
  statusHistory: Array<{ id: string; toStatus: string; reason: string | null; createdAt: string }>;
  supplierReservations: Array<{ id: string; supplierName: string; confirmationRef: string }>;
}

export default function BookingDetailPage() {
  const params = useParams<{ id: string }>();
  const [booking, setBooking] = useState<BookingDetail | null>(null);
  const [reason, setReason] = useState('');
  const [payMethod, setPayMethod] = useState('UPI');
  const [payRef, setPayRef] = useState('');
  const [payAmountInr, setPayAmountInr] = useState('');
  const [msg, setMsg] = useState('');

  function loadBooking() {
    const token = localStorage.getItem('hhh_token');
    if (!token || !params?.id) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/customer/bookings/${params.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((b) => {
        setBooking(b);
        if (b && !payAmountInr) {
          setPayAmountInr(String(Math.round((b.balanceAmountPaise || 0) / 100)));
        }
      })
      .catch(() => {});
  }

  useEffect(() => {
    loadBooking();
  }, [params?.id]);

  async function submitManualPayment(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token || !booking) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/payments/manual`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        bookingId: booking.id,
        amountPaise: Math.round(Number(payAmountInr) * 100),
        method: payMethod,
        referenceNo: payRef,
      }),
    });
    if (res.ok) {
      setMsg('Manual payment reference submitted for finance verification.');
      setPayRef('');
      loadBooking();
    }
  }

  async function submitCancel(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token || !booking) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/customer/bookings/${booking.id}/cancel-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ reason }),
    });
    if (res.ok) {
      const updated = await res.json();
      setBooking((prev) => (prev ? { ...prev, status: updated.status } : prev));
      setMsg('Cancellation request submitted for review.');
      setReason('');
    }
  }

  return (
    <CustomerShell title={booking ? `Booking ${booking.bookingRef}` : 'Booking details'}>
      {msg && <div className="mb-4 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">{msg}</div>}
      {booking ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
              <p className="text-xs text-[var(--text-secondary)]">Current status</p>
              <p className="mt-1.5 font-mono text-sm font-semibold">{booking.status}</p>
            </div>
            <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
              <p className="text-xs text-[var(--text-secondary)]">Total / Paid</p>
              <p className="mt-1.5 text-lg font-semibold tabular-nums">
                ₹{(booking.totalAmountPaise / 100).toLocaleString('en-IN')} / ₹{(booking.paidAmountPaise / 100).toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
              <p className="text-xs text-[var(--text-secondary)]">Remaining balance</p>
              <p className="mt-1.5 text-lg font-semibold tabular-nums">
                ₹{(booking.balanceAmountPaise / 100).toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
            <h2 className="font-semibold text-base mb-3">Supplier confirmations</h2>
            {booking.supplierReservations.length ? (
              <ul className="space-y-2 text-sm">
                {booking.supplierReservations.map((s) => (
                  <li key={s.id} className="flex justify-between border-b border-[var(--border-default)] pb-2">
                    <span>{s.supplierName}</span>
                    <span className="font-mono text-xs">{s.confirmationRef}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[var(--text-secondary)]">
                No supplier confirmation recorded yet. Confirmed vouchers are issued only after supplier confirmation.
              </p>
            )}
          </div>

          <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
            <h2 className="font-semibold text-base mb-3">Status history</h2>
            <div className="space-y-2 text-sm">
              {booking.statusHistory.map((h) => (
                <div key={h.id} className="flex items-center justify-between py-1.5 border-b border-[var(--border-default)]">
                  <span className="font-mono text-xs">{h.toStatus}</span>
                  <span className="text-xs text-[var(--text-secondary)]">{h.reason || 'Status updated'}</span>
                </div>
              ))}
            </div>
          </div>

          {booking.balanceAmountPaise > 0 && (
            <form onSubmit={submitManualPayment} className="rounded-xl bg-white border border-[var(--border-default)] p-5 space-y-3">
              <h2 className="font-semibold text-base">Submit manual / bank payment reference</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Paid via NEFT, RTGS, UPI, cheque, or at our office? Enter your transaction reference below for finance verification.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select value={payMethod} onChange={(e) => setPayMethod(e.target.value)} className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm bg-white">
                  <option value="UPI">UPI</option>
                  <option value="NEFT_RTGS">NEFT / RTGS / IMPS</option>
                  <option value="CHEQUE">Cheque</option>
                  <option value="OFFICE_CASH">Cash at Office</option>
                </select>
                <input required value={payRef} onChange={(e) => setPayRef(e.target.value)} placeholder="UTR / Reference / Cheque No." className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
                <input required type="number" min={1} value={payAmountInr} onChange={(e) => setPayAmountInr(e.target.value)} placeholder="Amount (INR)" className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm tabular-nums" />
              </div>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium hover:bg-[var(--brand-primary-hover)]">
                Submit payment reference
              </button>
            </form>
          )}

          {!['COMPLETED', 'REFUNDED', 'REJECTED', 'EXPIRED', 'CANCELLATION_REQUESTED'].includes(booking.status) && (
            <form onSubmit={submitCancel} className="rounded-xl bg-white border border-[var(--border-default)] p-5 space-y-3">
              <h2 className="font-semibold text-base">Request cancellation</h2>
              <textarea
                required
                rows={2}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Reason for cancellation request (subject to supplier and booking terms)"
                className="w-full rounded-lg border border-[var(--border-default)] p-3 text-sm"
              />
              <button type="submit" className="px-4 py-2 rounded-lg border border-red-300 text-red-700 text-xs font-medium hover:bg-red-50">
                Submit cancellation request
              </button>
            </form>
          )}
        </div>
      ) : (
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-6 text-sm text-[var(--text-secondary)]">
          Loading booking details...
        </div>
      )}
    </CustomerShell>
  );
}
