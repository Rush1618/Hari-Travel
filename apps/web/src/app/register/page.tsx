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
      const apiBase = process.env.NEXT_PUBLIC_API_URL || '/api/v1';
      const res = await fetch(`${apiBase}/auth/register`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, password, dpdpConsent }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed.');
      router.push('/my-trips');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register.');
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    'w-full h-11 rounded-xl border border-[var(--border-default)] bg-white px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white border border-[var(--border-default)] p-8">
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">Create Customer Account</h1>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">Track enquiries, review quotations, and manage your trips.</p>
          {error && (
            <div className="mt-4 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-800" role="alert">{error}</div>
          )}
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Full Name *</label>
              <input id="reg-name" required value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Email *</label>
              <input id="reg-email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={inputClass} />
            </div>
            <div>
              <label htmlFor="reg-phone" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Mobile Number *</label>
              <input id="reg-phone" required value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className={inputClass} />
            </div>
            <div>
              <label htmlFor="reg-password" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Password (min 8 chars) *</label>
              <input id="reg-password" required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" className={inputClass} />
            </div>
            <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] leading-relaxed">
              <input required type="checkbox" checked={dpdpConsent} onChange={(e) => setDpdpConsent(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[var(--brand-primary)]" />
              <span>
                I consent to Hari Holiday Home processing my personal details for travel enquiry and booking services in accordance with the{' '}
                <Link href="/legal/privacy-policy" className="underline text-[var(--brand-primary)]">Privacy Policy</Link>.
              </span>
            </label>
            <button
              disabled={busy}
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-[var(--brand-primary)] text-white font-semibold text-sm hover:bg-[var(--brand-primary-hover)] disabled:opacity-60 transition-colors"
            >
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
