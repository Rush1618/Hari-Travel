'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const res = await fetch(`${apiBase}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, password, dpdpConsent }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed.');
      localStorage.setItem('hhh_token', data.accessToken);
      localStorage.setItem('hhh_user', JSON.stringify(data.user));
      router.push('/my-trips');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white border border-[var(--border-default)] p-8 shadow-sm">
          <h1 className="text-2xl font-bold">Create Customer Account</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Track enquiries, review quotations, and manage your trips.</p>
          {error && <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800">{error}</div>}
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Full Name *</label>
              <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Email *</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Mobile Number *</label>
              <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Password (min 8 chars) *</label>
              <input required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full h-11 rounded-lg border border-[var(--border-default)] px-3 text-sm" />
            </div>
            <label className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
              <input required type="checkbox" checked={dpdpConsent} onChange={(e) => setDpdpConsent(e.target.checked)} className="mt-0.5" />
              <span>
                I consent to Hari Holiday Home processing my personal details for travel enquiry and booking services in accordance with the{' '}
                <Link href="/legal/privacy-policy" className="underline text-[var(--brand-primary)]">Privacy Policy</Link>.
              </span>
            </label>
            <button disabled={busy} type="submit" className="w-full h-11 rounded-lg bg-[var(--brand-primary)] text-white font-semibold text-sm hover:bg-[var(--brand-primary-hover)] disabled:opacity-60">
              {busy ? 'Creating Account...' : 'Register'}
            </button>
          </form>
          <p className="mt-6 text-center text-xs text-[var(--text-secondary)]">
            Already registered?{' '}
            <Link href="/login" className="text-[var(--brand-primary)] font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
