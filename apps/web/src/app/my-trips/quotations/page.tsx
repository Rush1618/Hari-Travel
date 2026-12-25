'use client';

import { useEffect, useState } from 'react';
import { CustomerShell } from '@/components/CustomerShell';

interface QuotationItem {
  id: string;
  quoteNumber: string;
  version: number;
  grandTotalPaise: number;
  depositPaise: number;
  status: string;
  validUntil: string;
  lead: { destinationText: string };
}

export default function MyQuotationsPage() {
  const [quotes, setQuotes] = useState<QuotationItem[]>([]);
  const [msg, setMsg] = useState('');

  function loadQuotes() {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/customer/quotations`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then(setQuotes)
      .catch(() => {});
  }

  useEffect(() => {
    loadQuotes();
  }, []);

  async function respond(id: string, decision: 'ACCEPT' | 'REQUEST_MODIFICATION') {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/customer/quotations/${id}/respond`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ decision }),
    });
    if (res.ok) {
      setMsg(decision === 'ACCEPT' ? 'Quotation accepted and booking created.' : 'Modification request sent.');
      loadQuotes();
    }
  }

  return (
    <CustomerShell title="My quotations">
      {msg && <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-900">{msg}</div>}
      <div className="space-y-4">
        {quotes.length ? (
          quotes.map((q) => (
            <div key={q.id} className="rounded-xl bg-white border border-[var(--border-default)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[var(--text-muted)]">{q.quoteNumber} · v{q.version}</p>
                <h2 className="mt-1 font-semibold text-base">{q.lead?.destinationText || 'Custom Trip'}</h2>
                <p className="mt-1 text-sm tabular-nums text-[var(--text-secondary)]">
                  Total: ₹{(q.grandTotalPaise / 100).toLocaleString('en-IN')} · Deposit: ₹{(q.depositPaise / 100).toLocaleString('en-IN')}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[var(--text-secondary)]">{q.status}</span>
                {q.status !== 'ACCEPTED' && (
                  <>
                    <button
                      type="button"
                      onClick={() => respond(q.id, 'REQUEST_MODIFICATION')}
                      className="px-3 py-2 rounded-lg border border-[var(--border-default)] text-xs font-medium hover:bg-[var(--bg-canvas)]"
                    >
                      Request changes
                    </button>
                    <button
                      type="button"
                      onClick={() => respond(q.id, 'ACCEPT')}
                      className="px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium hover:bg-[var(--brand-primary-hover)]"
                    >
                      Accept quote
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl bg-white border border-[var(--border-default)] p-6 text-sm text-[var(--text-secondary)]">
            No quotations received yet.
          </div>
        )}
      </div>
    </CustomerShell>
  );
}
