'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CustomerShell } from '@/components/CustomerShell';

interface DashboardData {
  profile: { fullName: string; email: string };
  summary: {
    totalEnquiries: number;
    pendingQuotations: number;
    activeBookings: number;
    paymentsDuePaise: number;
  };
  recentEnquiries: Array<{ id: string; referenceNo: string; destinationText: string; status: string; createdAt: string }>;
  recentBookings: Array<{ id: string; bookingRef: string; status: string; totalAmountPaise: number; balanceAmountPaise: number }>;
}

export default function MyTripsDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/customer/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || 'Could not load dashboard.');
        setData(json);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to reach API.'));
  }, []);

  return (
    <CustomerShell title="Customer dashboard">
      {error && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          {error} (Ensure the API server and PostgreSQL database are running.)
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Enquiries</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">{data?.summary.totalEnquiries ?? 0}</p>
        </div>
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Pending quotations</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">{data?.summary.pendingQuotations ?? 0}</p>
        </div>
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Active bookings</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">{data?.summary.activeBookings ?? 0}</p>
        </div>
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Payments due</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            ₹{((data?.summary.paymentsDuePaise ?? 0) / 100).toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-base">Recent enquiries</h2>
            <Link href="/my-trips/enquiries" className="text-xs font-medium text-[var(--brand-primary)] hover:underline">
              View all →
            </Link>
          </div>
          {data?.recentEnquiries.length ? (
            <div className="divide-y divide-[var(--border-default)] text-sm">
              {data.recentEnquiries.map((enq) => (
                <div key={enq.id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{enq.destinationText}</p>
                    <p className="text-xs font-mono text-[var(--text-muted)]">{enq.referenceNo}</p>
                  </div>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">{enq.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">No enquiries found yet.</p>
          )}
        </div>

        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-base">Recent bookings</h2>
            <Link href="/my-trips/bookings" className="text-xs font-medium text-[var(--brand-primary)] hover:underline">
              View all →
            </Link>
          </div>
          {data?.recentBookings.length ? (
            <div className="divide-y divide-[var(--border-default)] text-sm">
              {data.recentBookings.map((b) => (
                <Link key={b.id} href={`/my-trips/bookings/${b.id}`} className="py-3 flex items-center justify-between hover:bg-[var(--bg-canvas)] px-2 rounded-lg">
                  <div>
                    <p className="font-mono font-medium">{b.bookingRef}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{b.status}</p>
                  </div>
                  <span className="text-sm font-medium tabular-nums">
                    ₹{(b.totalAmountPaise / 100).toLocaleString('en-IN')}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">No bookings yet. Accept a quotation to create a booking.</p>
          )}
        </div>
      </div>
    </CustomerShell>
  );
}
