'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BarChart3, ClipboardList, Compass, LogOut, Menu, Package, Share2, ShieldAlert, Users, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/admin', label: 'Business overview', icon: BarChart3 },
  { href: '/admin/employees', label: 'Employees & roles', icon: Users },
  { href: '/admin/catalog', label: 'Catalog & CMS', icon: Package },
  { href: '/admin/bookings', label: 'Bookings & payments', icon: ClipboardList },
  { href: '/admin/social', label: 'Facebook sync', icon: Share2 },
  { href: '/admin/audit-logs', label: 'Audit logs', icon: ShieldAlert },
];

export function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [adminName, setAdminName] = useState('');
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
        const roles: string[] = data.user?.roles || [];
        if (!roles.some((r) => ['SUPER_ADMIN', 'BUSINESS_MANAGER', 'AUDITOR'].includes(r))) {
          router.replace('/my-trips');
          return;
        }
        setAdminName(data.user?.email || 'Admin');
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
      <aside className="w-full lg:w-64 lg:shrink-0 bg-[#142226] text-stone-200 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div>
              <Link href="/" className="flex items-center gap-2 px-2 py-1 font-semibold text-base text-white">
                <Compass className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
                <span>Hari Holiday Home</span>
              </Link>
              <p className="px-2 mt-0.5 text-xs font-mono text-stone-400">Admin console</p>
            </div>
            <button
              type="button"
              aria-label="Toggle admin menu"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-white/15 text-stone-200 hover:bg-white/10"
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
                    active ? 'bg-white/15 text-white' : 'text-stone-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className={`${mobileNavOpen ? 'block' : 'hidden'} lg:block pt-4 mt-4 lg:mt-6 border-t border-white/10 space-y-2`}>
          {adminName && <p className="px-2 text-xs text-stone-400 truncate">{adminName}</p>}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 min-h-[44px] px-3 rounded-lg text-sm font-medium text-stone-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="min-h-16 bg-white border-b border-[var(--border-default)] px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <h1 className="text-base sm:text-lg font-semibold truncate">{title}</h1>
          <Link href="/agent" className="shrink-0 min-h-[44px] inline-flex items-center text-xs font-medium text-[var(--brand-primary)] hover:underline">
            Employee CRM →
          </Link>
        </header>
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full">{children}</main>
      </div>
    </div>
  );
}
