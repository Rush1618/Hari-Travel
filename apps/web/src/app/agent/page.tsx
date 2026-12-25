'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AgentShell } from '@/components/AgentShell';

interface OverviewResponse {
  employee: { fullName: string; employeeCode: string };
  metrics: {
    totalEnquiries: number;
    newLeads: number;
    quotesSent: number;
    awaitingPayment: number;
    supplierPending: number;
    confirmedBookings: number;
    cancellationRequests: number;
  };
}

export default function AgentOverviewPage() {
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/crm/overview`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.message || 'Unable to load CRM overview.');
        setData(j);
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Unable to reach API.'));
  }, []);

  const m = data?.metrics;

  return (
    <AgentShell title="Employee CRM overview">
      {error && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total enquiries', value: m?.totalEnquiries ?? 0 },
          { label: 'New leads', value: m?.newLeads ?? 0 },
          { label: 'Quotations sent', value: m?.quotesSent ?? 0 },
          { label: 'Awaiting payment', value: m?.awaitingPayment ?? 0 },
          { label: 'Supplier confirmations pending', value: m?.supplierPending ?? 0 },
          { label: 'Confirmed bookings', value: m?.confirmedBookings ?? 0 },
          { label: 'Cancellation requests', value: m?.cancellationRequests ?? 0 },
        ].map((card) => (
          <div key={card.label} className="rounded-xl bg-white border border-[var(--border-default)] p-5">
            <p className="text-xs text-[var(--text-secondary)]">{card.label}</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/agent/leads" className="rounded-xl bg-white border border-[var(--border-default)] p-5 hover:border-[var(--brand-primary)] transition-colors">
          <h2 className="font-semibold text-base">Manage leads</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">Review incoming enquiries and claim unassigned leads.</p>
        </Link>
        <Link href="/agent/quotations" className="rounded-xl bg-white border border-[var(--border-default)] p-5 hover:border-[var(--brand-primary)] transition-colors">
          <h2 className="font-semibold text-base">Build quotation</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">Create itemized INR quotes with taxes, discounts, and deposits.</p>
        </Link>
        <Link href="/agent/bookings" className="rounded-xl bg-white border border-[var(--border-default)] p-5 hover:border-[var(--brand-primary)] transition-colors">
          <h2 className="font-semibold text-base">Supplier confirmations</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">Record supplier reservation refs and manage booking states.</p>
        </Link>
      </div>
    </AgentShell>
  );
}
