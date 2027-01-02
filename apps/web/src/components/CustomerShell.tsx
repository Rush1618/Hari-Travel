'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Briefcase,
  Compass,
  CreditCard,
  FileText,
  LifeBuoy,
  LogOut,
  Menu,
  MessageSquare,
  Receipt,
  User,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/my-trips', label: 'Dashboard', icon: Briefcase },
  { href: '/my-trips/enquiries', label: 'My enquiries', icon: MessageSquare },
  { href: '/my-trips/quotations', label: 'My quotations', icon: Receipt },
  { href: '/my-trips/bookings', label: 'My bookings', icon: Compass },
  { href: '/my-trips/payments', label: 'My payments', icon: CreditCard },
  { href: '/my-trips/documents', label: 'Travel documents', icon: FileText },
  { href: '/my-trips/profile', label: 'My profile', icon: User },
  { href: '/my-trips/support', label: 'Support', icon: LifeBuoy },
];

export function CustomerShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || '/api/v1';
    fetch(`${apiBase}/auth/me`, { credentials: 'include' })
      .then(async (r) => {
        if (!r.ok) {
          router.replace('/login');
          return;
        }
        const data = await r.json();
        setUserEmail(data.user?.email || 'Customer');
      })
      .catch(() => router.replace('/login'));
  }, [router]);

  async function handleLogout() {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || '/api/v1';
    await fetch(`${apiBase}/auth/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
    router.push('/login');
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <aside className="w-full lg:w-64 lg:shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-[var(--border-default)] p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div>
              <Link href="/" className="flex items-center gap-2 px-2 py-1 font-semibold text-base text-[var(--text-primary)]">
                <Compass className="w-5 h-5 text-[var(--brand-primary)]" strokeWidth={1.5} />
                <span>Hari Holiday Home</span>
              </Link>
              <p className="px-2 mt-0.5 text-xs font-mono text-[var(--text-muted)]">My trips portal</p>
            </div>
            <button
              type="button"
              aria-label="Toggle customer portal menu"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-[var(--border-default)] text-[var(--text-primary)] hover:bg-[var(--bg-canvas)]"
            >
              {mobileNavOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>

          <nav className={`${mobileNavOpen ? 'block' : 'hidden'} lg:block mt-4 lg:mt-6 space-y-1`}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={`flex items-center gap-2.5 min-h-[44px] px-3 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[var(--brand-primary)] text-white'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className={`${mobileNavOpen ? 'block' : 'hidden'} lg:block pt-4 mt-4 lg:mt-6 border-t border-[var(--border-default)] space-y-2`}>
          {userEmail && <p className="px-2 text-xs text-[var(--text-secondary)] truncate">{userEmail}</p>}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 min-h-[44px] px-3 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-red-50 hover:text-red-700 transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="min-h-16 bg-white border-b border-[var(--border-default)] px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <h1 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] truncate">{title}</h1>
          <Link href="/enquire" className="shrink-0 min-h-[44px] inline-flex items-center text-xs font-medium px-3.5 py-2 rounded-lg bg-[var(--brand-primary)] text-white hover:bg-[var(--brand-primary-hover)] transition-colors">
            New trip enquiry
          </Link>
        </header>
        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full">{children}</main>
      </div>
    </div>
  );
}
