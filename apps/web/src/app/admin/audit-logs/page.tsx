'use client';

import { useEffect, useState } from 'react';
import { AdminShell } from '@/components/AdminShell';

interface AuditRow {
  id: string;
  action: string;
  resource: string;
  resourceId: string | null;
  ipAddress: string | null;
  createdAt: string;
  user?: { email: string } | null;
}

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AuditRow[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/admin/audit-logs`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then(setLogs)
      .catch(() => {});
  }, []);

  return (
    <AdminShell title="Audit logs">
      <div className="rounded-xl bg-white border border-[var(--border-default)] overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
            <tr>
              <th className="p-4 font-medium">Action</th>
              <th className="p-4 font-medium">Resource</th>
              <th className="p-4 font-medium">Actor</th>
              <th className="p-4 font-medium">IP</th>
              <th className="p-4 font-medium">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-default)]">
            {logs.map((l) => (
              <tr key={l.id}>
                <td className="p-4 font-mono text-xs">{l.action}</td>
                <td className="p-4 text-xs">{l.resource}</td>
                <td className="p-4 text-xs">{l.user?.email || 'System'}</td>
                <td className="p-4 font-mono text-xs">{l.ipAddress || '—'}</td>
                <td className="p-4 text-xs tabular-nums">{new Date(l.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
