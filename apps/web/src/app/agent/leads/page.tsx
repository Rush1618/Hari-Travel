'use client';

import { useEffect, useState } from 'react';
import { AgentShell } from '@/components/AgentShell';

interface LeadRow {
  id: string;
  referenceNo: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  destinationText: string;
  adults: number;
  children: number;
  accommodationType: string;
  status: string;
  assignedEmployee?: { fullName: string; employeeCode: string } | null;
}

export default function AgentLeadsPage() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [q, setQ] = useState('');

  function loadLeads(search = '') {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/crm/leads?q=${encodeURIComponent(search)}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : []))
      .then(setLeads)
      .catch(() => {});
  }

  useEffect(() => {
    loadLeads();
  }, []);

  async function updateStatus(id: string, status: string) {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/crm/leads/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    if (res.ok) loadLeads(q);
  }

  return (
    <AgentShell title="Leads & enquiries">
      <div className="mb-4 flex gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by reference, customer name, or destination"
          className="h-10 rounded-lg border border-[var(--border-default)] bg-white px-3 text-sm w-full max-w-md"
        />
        <button
          type="button"
          onClick={() => loadLeads(q)}
          className="px-4 h-10 rounded-lg bg-[var(--brand-primary)] text-white text-sm font-medium"
        >
          Search
        </button>
      </div>

      <div className="rounded-xl bg-white border border-[var(--border-default)] overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
            <tr>
              <th className="p-4 font-medium">Ref</th>
              <th className="p-4 font-medium">Customer</th>
              <th className="p-4 font-medium">Destination</th>
              <th className="p-4 font-medium">Pax / Stay</th>
              <th className="p-4 font-medium">Assigned</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-default)]">
            {leads.length ? (
              leads.map((l) => (
                <tr key={l.id}>
                  <td className="p-4 font-mono text-xs">{l.referenceNo}</td>
                  <td className="p-4">
                    <p className="font-medium">{l.contactName}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{l.contactPhone} · {l.contactEmail}</p>
                  </td>
                  <td className="p-4">{l.destinationText}</td>
                  <td className="p-4 text-xs tabular-nums">{l.adults}A {l.children}C · {l.accommodationType}</td>
                  <td className="p-4 text-xs">{l.assignedEmployee?.fullName || 'Unassigned'}</td>
                  <td className="p-4">
                    <select
                      value={l.status}
                      onChange={(e) => updateStatus(l.id, e.target.value)}
                      className="h-9 rounded-lg border border-[var(--border-default)] bg-white px-2 text-xs font-mono"
                    >
                      <option value="NEW_ENQUIRY">NEW_ENQUIRY</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="REQUIREMENTS_PENDING">REQUIREMENTS_PENDING</option>
                      <option value="QUOTE_PREPARATION">QUOTE_PREPARATION</option>
                      <option value="QUOTE_SENT">QUOTE_SENT</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="p-6 text-center text-[var(--text-secondary)]">
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AgentShell>
  );
}
