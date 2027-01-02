'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Briefcase, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const DEMO_ACCOUNTS = [
  {
    label: 'Demo Admin',
    role: 'Super Admin → /admin',
    email: 'admin@hariholidayhome.local',
    password: 'DevPass@2026',
    icon: ShieldCheck,
  },
  {
    label: 'Demo CRM Agent',
    role: 'Travel Consultant → /agent',
    email: 'agent@hariholidayhome.local',
    password: 'DevPass@2026',
    icon: Briefcase,
  },
] as const;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function performLogin(loginEmail: string, loginPassword: string) {
    setBusy(true);
    setError('');
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || '/api/v1';
      const res = await fetch(`${apiBase}/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed.');
      const roles: string[] = data.user?.roles || [];
      if (roles.includes('SUPER_ADMIN') || roles.includes('BUSINESS_MANAGER')) {
        router.push('/admin');
      } else if (roles.some((r) => r !== 'CUSTOMER')) {
        router.push('/agent');
      } else {
        router.push('/my-trips');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in.';
      setError(
        msg === 'Failed to fetch'
          ? 'Could not reach the built-in API route (/api/v1). Refresh the page or restart npm run dev.'
          : msg,
      );
    } finally {
      setBusy(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await performLogin(email, password);
  }

  const inputClass =
    'w-full h-11 rounded-xl border border-[var(--border-default)] bg-white px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15';

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white border border-[var(--border-default)] p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Sign in to Hari Holiday Home
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Access My Trips, Employee CRM, or the Admin Console.
          </p>

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-800" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Email
              </label>
              <input
                id="login-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Password
              </label>
              <input
                id="login-password"
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
                className={inputClass}
              />
            </div>
            <button
              disabled={busy}
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-[var(--brand-primary)] text-white font-semibold text-sm hover:bg-[var(--brand-primary-hover)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {busy ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {process.env.NODE_ENV !== 'production' && (
            <div className="mt-6 pt-5 border-t border-[var(--border-default)]">
              <p className="text-xs font-semibold text-[var(--text-secondary)] mb-2.5">
                Quick demo login (local development)
              </p>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5">
                {DEMO_ACCOUNTS.map((acct) => {
                  const Icon = acct.icon;
                  return (
                    <button
                      key={acct.email}
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setEmail(acct.email);
                        setPassword(acct.password);
                        void performLogin(acct.email, acct.password);
                      }}
                      className="min-h-[52px] flex items-center gap-2.5 text-left rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/60 hover:bg-[var(--bg-canvas)] hover:border-[var(--brand-primary)]/40 px-3 py-2 transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <span className="w-8 h-8 rounded-lg bg-white border border-[var(--border-default)] flex items-center justify-center shrink-0 text-[var(--brand-primary)]">
                        <Icon className="w-4 h-4" strokeWidth={1.6} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[var(--text-primary)] truncate">
                          {acct.label}
                        </span>
                        <span className="block text-[10px] text-[var(--text-muted)] truncate">
                          {acct.role}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-[var(--text-muted)]">
                Works out of the box with built-in demo API (no Docker required).
              </p>
            </div>
          )}

          <p className="mt-6 text-center text-xs text-[var(--text-secondary)]">
            New customer?{' '}
            <Link href="/register" className="text-[var(--brand-primary)] font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
