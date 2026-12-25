'use client';

import { useEffect, useState } from 'react';
import { AgentShell } from '@/components/AgentShell';
import { Plus, Trash2 } from 'lucide-react';

interface LeadOption {
  id: string;
  referenceNo: string;
  contactName: string;
  destinationText: string;
}

interface QuoteRow {
  id: string;
  quoteNumber: string;
  grandTotalPaise: number;
  depositPaise: number;
  status: string;
  lead: { destinationText: string; contactName: string };
}

interface LineDraft {
  description: string;
  unitPriceInr: string;
  quantity: string;
  taxPercent: string;
}

export default function AgentQuotationsPage() {
  const [leads, setLeads] = useState<LeadOption[]>([]);
  const [quotes, setQuotes] = useState<QuoteRow[]>([]);
  const [leadId, setLeadId] = useState('');
  const [items, setItems] = useState<LineDraft[]>([
    { description: '', unitPriceInr: '25000', quantity: '2', taxPercent: '5' },
  ]);
  const [discountInr, setDiscountInr] = useState('0');
  const [depositPercent, setDepositPercent] = useState('30');
  const [validUntil, setValidUntil] = useState('2026-12-31');
  const [msg, setMsg] = useState('');

  function loadAll() {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/crm/leads`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => {
        setLeads(rows);
        if (rows.length && !leadId) setLeadId(rows[0].id);
      })
      .catch(() => {});
    fetch(`${apiBase}/crm/quotations`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then(setQuotes)
      .catch(() => {});
  }

  useEffect(() => {
    loadAll();
  }, []);

  const subtotalInr = items.reduce((s, it) => s + (Number(it.unitPriceInr) || 0) * (Number(it.quantity) || 0), 0);
  const discInr = Math.min(Number(discountInr) || 0, subtotalInr);
  const rawTax = items.reduce(
    (s, it) => s + ((Number(it.unitPriceInr) || 0) * (Number(it.quantity) || 0) * (Number(it.taxPercent) || 0)) / 100,
    0,
  );
  const taxInr = subtotalInr > 0 ? Math.round(rawTax * ((subtotalInr - discInr) / subtotalInr)) : 0;
  const grandTotalInr = subtotalInr - discInr + taxInr;
  const depositInr = Math.round((grandTotalInr * (Number(depositPercent) || 100)) / 100);

  async function createQuote(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token || !leadId) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/crm/quotations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        leadId,
        validUntil,
        items: items.map((it) => ({
          description: it.description,
          unitPricePaise: Math.round(Number(it.unitPriceInr) * 100),
          quantity: Number(it.quantity),
          taxRateBps: Math.round(Number(it.taxPercent) * 100),
        })),
        discountPaise: Math.round(Number(discountInr) * 100),
        depositPercentageBps: Math.round(Number(depositPercent) * 100),
      }),
    });
    if (res.ok) {
      setMsg('Quotation created.');
      setItems([{ description: '', unitPriceInr: '25000', quantity: '2', taxPercent: '5' }]);
      loadAll();
    }
  }

  async function sendQuote(id: string) {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/crm/quotations/${id}/send`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setMsg('Quotation marked as SENT.');
      loadAll();
    }
  }

  return (
    <AgentShell title="Quotation builder">
      {msg && <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-900">{msg}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={createQuote} className="rounded-xl bg-white border border-[var(--border-default)] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base">Manual multi-item quotation</h2>
            <button
              type="button"
              onClick={() => setItems((prev) => [...prev, { description: '', unitPriceInr: '0', quantity: '1', taxPercent: '5' }])}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--brand-primary)] hover:underline"
            >
              <Plus className="w-3.5 h-3.5" /> Add item
            </button>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Lead</label>
            <select required value={leadId} onChange={(e) => setLeadId(e.target.value)} className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm bg-white">
              {leads.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.referenceNo} — {l.contactName} ({l.destinationText})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            {items.map((item, idx) => (
              <div key={idx} className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-3 space-y-2">
                <div className="flex gap-2">
                  <input
                    required
                    value={item.description}
                    onChange={(e) => setItems((prev) => prev.map((r, i) => (i === idx ? { ...r, description: e.target.value } : r)))}
                    placeholder="Hotel / Flight / Villa / Transfer / Fee"
                    className="flex-1 h-9 rounded-lg border border-[var(--border-default)] bg-white px-3 text-sm"
                  />
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    required
                    type="number"
                    min={0}
                    value={item.unitPriceInr}
                    onChange={(e) => setItems((prev) => prev.map((r, i) => (i === idx ? { ...r, unitPriceInr: e.target.value } : r)))}
                    placeholder="Unit ₹"
                    className="h-9 rounded-lg border border-[var(--border-default)] bg-white px-2.5 text-xs tabular-nums"
                  />
                  <input
                    required
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => setItems((prev) => prev.map((r, i) => (i === idx ? { ...r, quantity: e.target.value } : r)))}
                    placeholder="Qty"
                    className="h-9 rounded-lg border border-[var(--border-default)] bg-white px-2.5 text-xs tabular-nums"
                  />
                  <input
                    type="number"
                    min={0}
                    value={item.taxPercent}
                    onChange={(e) => setItems((prev) => prev.map((r, i) => (i === idx ? { ...r, taxPercent: e.target.value } : r)))}
                    placeholder="Tax %"
                    className="h-9 rounded-lg border border-[var(--border-default)] bg-white px-2.5 text-xs tabular-nums"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Discount (INR)</label>
              <input type="number" min={0} value={discountInr} onChange={(e) => setDiscountInr(e.target.value)} className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm tabular-nums" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Deposit (%)</label>
              <input type="number" min={10} max={100} value={depositPercent} onChange={(e) => setDepositPercent(e.target.value)} className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm tabular-nums" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Valid until</label>
              <input required type="date" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} className="w-full h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm tabular-nums" />
            </div>
          </div>

          <div className="rounded-lg bg-[var(--bg-subtle)] p-3 text-xs space-y-1 tabular-nums">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotalInr.toLocaleString('en-IN')}</span></div>
            <div className="flex justify-between"><span>Discount</span><span>-₹{discInr.toLocaleString('en-IN')}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>₹{taxInr.toLocaleString('en-IN')}</span></div>
            <div className="flex justify-between font-semibold text-sm pt-1 border-t border-[var(--border-default)]">
              <span>Grand total (Deposit: ₹{depositInr.toLocaleString('en-IN')})</span>
              <span>₹{grandTotalInr.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button type="submit" className="px-5 py-2.5 rounded-lg bg-[var(--brand-primary)] text-white text-sm font-medium hover:bg-[var(--brand-primary-hover)]">
            Generate quotation
          </button>
        </form>

        <div className="rounded-xl bg-white border border-[var(--border-default)] p-6 space-y-4">
          <h2 className="font-semibold text-base">Recent quotations</h2>
          <div className="divide-y divide-[var(--border-default)]">
            {quotes.length ? (
              quotes.map((q) => (
                <div key={q.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                  <div>
                    <p className="font-mono text-xs text-[var(--text-muted)]">{q.quoteNumber}</p>
                    <p className="font-medium">{q.lead?.contactName} · {q.lead?.destinationText}</p>
                    <p className="text-xs tabular-nums text-[var(--text-secondary)]">
                      Grand total: ₹{(q.grandTotalPaise / 100).toLocaleString('en-IN')} · Deposit: ₹{(q.depositPaise / 100).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs">{q.status}</span>
                    {q.status === 'DRAFT' && (
                      <button
                        type="button"
                        onClick={() => sendQuote(q.id)}
                        className="px-3 py-1.5 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-medium"
                      >
                        Send
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-[var(--text-secondary)]">No quotations created yet.</p>
            )}
          </div>
        </div>
      </div>
    </AgentShell>
  );
}
