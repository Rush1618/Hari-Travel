'use client';

import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/AdminShell';

interface AdminOverview {
  counts: {
    totalLeads: number;
    totalCustomers: number;
    totalEmployees: number;
    totalDestinations: number;
    totalPackages: number;
    totalProperties: number;
    totalBookings: number;
    confirmedBookings: number;
  };
  financials: {
    grossBookingValuePaise: number;
    collectedPaymentsPaise: number;
    outstandingBalancesPaise: number;
  };
  recentLogs: Array<{ id: string; action: string; resource: string; createdAt: string; user?: { email: string } | null }>;
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/admin/overview`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.message || 'Unable to load admin overview.');
        setData(j);
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Unable to reach API.'));
  }, []);

  const c = data?.counts;
  const f = data?.financials;

  return (
    <AdminShell title="Business overview">
      {error && <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Gross booking value</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            ₹{((f?.grossBookingValuePaise ?? 0) / 100).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Collected payments (verified)</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--brand-primary)]">
            ₹{((f?.collectedPaymentsPaise ?? 0) / 100).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
          <p className="text-xs text-[var(--text-secondary)]">Outstanding balances</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            ₹{((f?.outstandingBalancesPaise ?? 0) / 100).toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Leads / Enquiries', value: c?.totalLeads ?? 0 },
          { label: 'Customers', value: c?.totalCustomers ?? 0 },
          { label: 'Employees', value: c?.totalEmployees ?? 0 },
          { label: 'Destinations', value: c?.totalDestinations ?? 0 },
          { label: 'Packages', value: c?.totalPackages ?? 0 },
          { label: 'Villas / Properties', value: c?.totalProperties ?? 0 },
          { label: 'Total bookings', value: c?.totalBookings ?? 0 },
          { label: 'Confirmed bookings', value: c?.confirmedBookings ?? 0 },
        ].map((item) => (
          <div key={item.label} className="rounded-xl bg-white border border-[var(--border-default)] p-4">
            <p className="text-xs text-[var(--text-secondary)]">{item.label}</p>
            <p className="mt-1.5 text-xl font-semibold tabular-nums">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white border border-[var(--border-default)] p-5">
        <h2 className="font-semibold text-base mb-3">Recent audit activity</h2>
        <div className="divide-y divide-[var(--border-default)] text-sm">
          {data?.recentLogs.length ? (
            data.recentLogs.map((log) => (
              <div key={log.id} className="py-2.5 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-medium">{log.action}</span>
                  <span className="text-xs text-[var(--text-secondary)] ml-2">({log.resource})</span>
                </div>
                <span className="text-xs text-[var(--text-muted)]">{log.user?.email || 'System'}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-[var(--text-secondary)]">No audit events recorded yet.</p>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
