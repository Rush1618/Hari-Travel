'use client';

import { useEffect, useState } from 'react';
import { CustomerShell } from '@/components/CustomerShell';

export default function MyProfilePage() {
  const [fullName, setFullName] = useState('');
  const [preferredCity, setPreferredCity] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/customer/dashboard`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.profile) {
          setFullName(d.profile.fullName || '');
          setPreferredCity(d.profile.preferredCity || '');
          setPhone(d.profile.phone || '');
        }
      })
      .catch(() => {});
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('hhh_token');
    if (!token) return;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/customer/profile`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ fullName, preferredCity, phone }),
    });
    if (res.ok) setMsg('Profile updated.');
  }

  return (
    <CustomerShell title="My profile">
      {msg && <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-900">{msg}</div>}
      <form onSubmit={onSubmit} className="max-w-lg rounded-xl bg-white border border-[var(--border-default)] p-6 space-y-4">
        <div>
          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Full name</label>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Mobile number</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Preferred departure city</label>
          <input value={preferredCity} onChange={(e) => setPreferredCity(e.target.value)} placeholder="e.g. Mumbai" className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
        </div>
        <button type="submit" className="px-5 py-2.5 rounded-lg bg-[var(--brand-primary)] text-white text-sm font-medium hover:bg-[var(--brand-primary-hover)]">
          Save changes
        </button>
      </form>
    </CustomerShell>
  );
}
