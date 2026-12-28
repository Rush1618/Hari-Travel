'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BarChart3, ClipboardList, Compass, LogOut, Package, Share2, ShieldAlert, Users } from 'lucide-react';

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

  useEffect(() => {
    const token = localStorage.getItem('hhh_token');
    if (!token) {
      router.replace('/login');
      return;
    }
    try {
      const raw = localStorage.getItem('hhh_user');
      if (raw) {
        const u = JSON.parse(raw);
        const roles: string[] = u.roles || [];
        if (!roles.some((r) => ['SUPER_ADMIN', 'BUSINESS_MANAGER', 'AUDITOR'].includes(r))) {
          router.replace('/my-trips');
          return;
        }
        setAdminName(u.fullName || u.email || 'Admin');
      }
    } catch {
      setAdminName('Admin');
    }
  }, [router]);

  function handleLogout() {
    localStorage.removeItem('hhh_token');
    localStorage.removeItem('hhh_user');
    router.push('/login');
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <aside className="w-full lg:w-64 bg-[#142226] text-stone-200 p-4 flex flex-col justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2 px-2 py-2 font-semibold text-base text-white">
            <Compass className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
            <span>Hari Holiday Home</span>
          </Link>
          <p className="px-2 mt-1 text-xs font-mono text-stone-400">Admin console</p>

          <nav className="mt-6 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 h-9 px-3 rounded-lg text-sm font-medium transition-colors ${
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

        <div className="pt-4 mt-6 border-t border-white/10 space-y-2">
          {adminName && <p className="px-2 text-xs text-stone-400 truncate">{adminName}</p>}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 h-9 px-3 rounded-lg text-sm font-medium text-stone-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[var(--border-default)] px-6 flex items-center justify-between">
          <h1 className="text-lg font-semibold">{title}</h1>
          <Link href="/agent" className="text-xs font-medium text-[var(--brand-primary)] hover:underline">
            Employee CRM →
          </Link>
        </header>
        <main className="flex-1 p-6 max-w-7xl w-full">{children}</main>
      </div>
    </div>
  );
}
