'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Compass,
  CreditCard,
  IndianRupee,
  MessageSquare,
  Package,
  RefreshCw,
  Search,
  Share2,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { BookingFunnelChart, FinancialRingChart, OperationsBarChart } from '@/components/AdminCharts';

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

const QUICK_LINKS = [
  { href: '/admin/bookings', label: 'Bookings & payments', desc: 'Verify receipts & suppliers', icon: ClipboardList },
  { href: '/admin/catalog', label: 'Catalog & CMS', desc: 'Destinations & packages', icon: Package },
  { href: '/admin/employees', label: 'Employees & roles', desc: 'RBAC staff access', icon: Users },
  { href: '/admin/social', label: 'Facebook sync', desc: 'Social post feed', icon: Share2 },
];

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [logQuery, setLogQuery] = useState('');

  async function loadOverview() {
    setLoading(true);
    setError('');
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || '/api/v1';
      const r = await fetch(`${apiBase}/admin/overview`, { credentials: 'include' });
      const j = await r.json();
      if (!r.ok) throw new Error(j.message || 'Unable to load admin overview.');
      setData(j);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to reach API.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadOverview();
  }, []);

  const c = data?.counts;
  const f = data?.financials;

  const filteredLogs = useMemo(() => {
    const logs = data?.recentLogs ?? [];
    if (!logQuery.trim()) return logs;
    const q = logQuery.trim().toLowerCase();
    return logs.filter(
      (l) =>
        l.action.toLowerCase().includes(q) ||
        l.resource.toLowerCase().includes(q) ||
        (l.user?.email || 'system').toLowerCase().includes(q),
    );
  }, [data?.recentLogs, logQuery]);

  const inventoryBars = [
    { label: 'Destinations', value: c?.totalDestinations ?? 0, color: '#0D4A52' },
    { label: 'Packages', value: c?.totalPackages ?? 0, color: '#1E6B75' },
    { label: 'Villas / Properties', value: c?.totalProperties ?? 0, color: '#B45309' },
    { label: 'Employees', value: c?.totalEmployees ?? 0, color: '#57534E' },
  ];

  const crmBars = [
    { label: 'Leads & Enquiries', value: c?.totalLeads ?? 0, color: '#0D4A52' },
    { label: 'Registered Customers', value: c?.totalCustomers ?? 0, color: '#1E6B75' },
    { label: 'Total Bookings', value: c?.totalBookings ?? 0, color: '#B45309' },
    { label: 'Confirmed Bookings', value: c?.confirmedBookings ?? 0, color: '#059669' },
  ];

  return (
    <AdminShell title="Business overview">
      <div className="space-y-6">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm text-[var(--text-secondary)]">
              Live database snapshot of bookings, verified receipts, inventory, and audit activity.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadOverview()}
            disabled={loading}
            className="min-h-[40px] self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-white border border-[var(--border-default)] hover:border-[var(--brand-primary)]/40 px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh data
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Executive KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#142226] text-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-stone-300">Gross booking value</p>
              <IndianRupee className="w-4 h-4 text-amber-300" strokeWidth={1.6} />
            </div>
            <p className="mt-3 text-2xl font-semibold tabular-nums">
              ₹{((f?.grossBookingValuePaise ?? 0) / 100).toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-[11px] text-stone-400">Across {c?.totalBookings ?? 0} total bookings</p>
          </div>

          <div className="rounded-2xl bg-white border border-[var(--border-default)] p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[var(--text-secondary)]">Collected (verified)</p>
              <CreditCard className="w-4 h-4 text-[var(--brand-primary)]" strokeWidth={1.6} />
            </div>
            <p className="mt-3 text-2xl font-semibold tabular-nums text-[var(--brand-primary)]">
              ₹{((f?.collectedPaymentsPaise ?? 0) / 100).toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">Server-verified receipts only</p>
          </div>

          <div className="rounded-2xl bg-white border border-[var(--border-default)] p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[var(--text-secondary)]">Outstanding balance</p>
              <Building2 className="w-4 h-4 text-[var(--brand-accent)]" strokeWidth={1.6} />
            </div>
            <p className="mt-3 text-2xl font-semibold tabular-nums text-[var(--brand-accent)]">
              ₹{((f?.outstandingBalancesPaise ?? 0) / 100).toLocaleString('en-IN')}
            </p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">Pending payment follow-up</p>
          </div>

          <div className="rounded-2xl bg-white border border-[var(--border-default)] p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[var(--text-secondary)]">Confirmed trips</p>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" strokeWidth={1.6} />
            </div>
            <p className="mt-3 text-2xl font-semibold tabular-nums">
              {c?.confirmedBookings ?? 0}
              <span className="text-sm font-normal text-[var(--text-muted)]"> / {c?.totalBookings ?? 0}</span>
            </p>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">{c?.totalLeads ?? 0} active leads in pipeline</p>
          </div>
        </div>

        {/* Analytics Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <FinancialRingChart
            grossPaise={f?.grossBookingValuePaise ?? 0}
            collectedPaise={f?.collectedPaymentsPaise ?? 0}
            outstandingPaise={f?.outstandingBalancesPaise ?? 0}
          />
          <BookingFunnelChart
            leads={c?.totalLeads ?? 0}
            bookings={c?.totalBookings ?? 0}
            confirmed={c?.confirmedBookings ?? 0}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <OperationsBarChart
            title="Catalog & team footprint"
            subtitle="Published & draft products managed in the platform"
            data={inventoryBars}
          />
          <OperationsBarChart
            title="CRM & booking volume"
            subtitle="Lead intake, customer accounts, and booking counts"
            data={crmBars}
          />
        </div>

        {/* Quick Navigation Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-white border border-[var(--border-default)] hover:border-[var(--brand-primary)]/45 p-4 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-[var(--bg-canvas)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{item.label}</p>
                    <p className="text-xs text-[var(--text-muted)] truncate">{item.desc}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--brand-primary)] transition-colors shrink-0" />
              </Link>
            );
          })}
        </div>

        {/* Searchable Audit Log Table */}
        <div className="rounded-2xl bg-white border border-[var(--border-default)] overflow-hidden">
          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-default)]">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--brand-primary)]" strokeWidth={1.6} />
              <h2 className="font-semibold text-base">Recent audit activity</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={logQuery}
                  onChange={(e) => setLogQuery(e.target.value)}
                  placeholder="Filter logs..."
                  className="w-full h-9 rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)]/40 pl-8 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-primary)] focus:outline-none"
                />
              </div>
              <Link href="/admin/audit-logs" className="text-xs font-semibold text-[var(--brand-primary)] hover:underline whitespace-nowrap">
                View all →
              </Link>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="bg-[var(--bg-canvas)]/60 text-xs text-[var(--text-secondary)]">
                <tr>
                  <th className="px-5 py-3 font-medium">Action</th>
                  <th className="px-5 py-3 font-medium">Resource</th>
                  <th className="px-5 py-3 font-medium">Actor</th>
                  <th className="px-5 py-3 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)]">
                {filteredLogs.length ? (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-[var(--bg-canvas)]/30 transition-colors">
                      <td className="px-5 py-3">
                        <span className="inline-flex items-center rounded-full bg-[var(--bg-canvas)] border border-[var(--border-default)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--brand-primary)]">
                          {log.action}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs text-[var(--text-secondary)]">{log.resource}</td>
                      <td className="px-5 py-3 text-xs text-[var(--text-primary)]">{log.user?.email || 'System'}</td>
                      <td className="px-5 py-3 text-xs text-[var(--text-muted)] text-right tabular-nums">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-sm text-[var(--text-secondary)]">
                      <MessageSquare className="w-5 h-5 mx-auto mb-2 text-[var(--text-muted)]" strokeWidth={1.5} />
                      {logQuery ? 'No matching audit events.' : 'No audit events recorded yet.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
