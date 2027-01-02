'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, PhoneCall, User, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const overHero = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const navLinkClass = (active: boolean) =>
    overHero
      ? `relative px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
          active
            ? 'text-white font-semibold after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-amber-400'
            : 'text-white/85 hover:text-white'
        }`
      : `relative px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
          active
            ? 'text-[var(--brand-primary)] font-semibold after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-[var(--brand-accent)]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`;

  return (
    <header
      className={`${isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'} z-40 transition-all duration-300 ${
        overHero
          ? 'bg-[#142226]/28 backdrop-blur-md border-b border-white/15'
          : 'bg-[var(--bg-canvas)]/82 backdrop-blur-xl border-b border-[var(--border-default)] shadow-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[var(--brand-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-[4rem] h-[clamp(4rem,7.2dvh,4.75rem)] flex items-center justify-between gap-4">
        {/* Bespoke Brand Emblem & Editorial Wordmark */}
        <Link href="/" className="shrink-0" aria-label="Hari Holiday Home — Home">
          <BrandLogo variant={overHero ? 'light' : 'dark'} />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          <Link href="/" className={navLinkClass(isActive('/'))}>
            Home
          </Link>

          {/* Destinations Dropdown */}
          <div className="relative group">
            <Link
              href="/destinations"
              className={`inline-flex items-center gap-1 ${navLinkClass(isActive('/destinations'))}`}
            >
              <span>Destinations</span>
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" strokeWidth={1.5} />
            </Link>
            <div className="hidden group-hover:grid absolute left-0 top-full pt-2 w-[420px]">
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[var(--bg-surface)] shadow-xl p-4 ring-1 ring-black/5">
                <div>
                  <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Domestic India
                  </p>
                  <div className="space-y-0.5 text-xs">
                    <Link href="/destinations/goa" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Goa</Link>
                    <Link href="/destinations/kerala" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Kerala</Link>
                    <Link href="/destinations/kashmir" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Kashmir</Link>
                    <Link href="/destinations/ladakh" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Ladakh</Link>
                    <Link href="/destinations/rajasthan" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Rajasthan</Link>
                    <Link href="/destinations/domestic" className="block px-2 py-1.5 rounded-lg text-[var(--brand-primary)] font-semibold hover:underline">All 9 domestic →</Link>
                  </div>
                </div>
                <div className="border-l border-[var(--border-default)] pl-3">
                  <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    International
                  </p>
                  <div className="space-y-0.5 text-xs">
                    <Link href="/destinations/dubai" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Dubai</Link>
                    <Link href="/destinations/maldives" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Maldives</Link>
                    <Link href="/destinations/singapore" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Singapore</Link>
                    <Link href="/destinations/thailand" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Thailand</Link>
                    <Link href="/destinations/seychelles" className="block px-2 py-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Seychelles</Link>
                    <Link href="/destinations/international" className="block px-2 py-1.5 rounded-lg text-[var(--brand-primary)] font-semibold hover:underline">All 7 international →</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link href="/packages" className={navLinkClass(isActive('/packages'))}>
            Packages
          </Link>

          {/* Villas Dropdown */}
          <div className="relative group">
            <Link
              href="/villas"
              className={`inline-flex items-center gap-1 ${navLinkClass(isActive('/villas') || isActive('/farmhouses'))}`}
            >
              <span>Villas &amp; Stays</span>
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" strokeWidth={1.5} />
            </Link>
            <div className="hidden group-hover:block absolute left-0 top-full pt-2 w-64">
              <div className="rounded-2xl bg-[var(--bg-surface)] shadow-xl p-2 text-xs ring-1 ring-black/5">
                <Link href="/villas" className="block px-3 py-2.5 rounded-xl hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] font-medium">
                  Luxury villas &amp; holiday homes
                </Link>
                <Link href="/villas/panchgani-luxury-3-bhk-villa" className="block px-3 py-2.5 rounded-xl hover:bg-[var(--bg-canvas)] text-[var(--text-secondary)]">
                  Panchgani Luxury 3 BHK Villa
                </Link>
                <Link href="/farmhouses" className="block px-3 py-2.5 rounded-xl hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] font-medium">
                  Farmhouses &amp; group celebrations
                </Link>
              </div>
            </div>
          </div>

          <Link href="/cruises/cordelia" className={navLinkClass(isActive('/cruises'))}>
            Cruises
          </Link>
          <Link href="/custom-trip" className={navLinkClass(isActive('/custom-trip'))}>
            Custom Trip
          </Link>
          <Link href="/contact" className={navLinkClass(isActive('/contact'))}>
            Contact
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            href="/my-trips"
            className={`min-h-[42px] inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              overHero
                ? 'bg-white/12 border-white/25 text-white hover:bg-white/22'
                : 'bg-[var(--bg-surface)] border-[var(--border-default)] hover:border-[var(--brand-primary)]/45 text-[var(--text-primary)]'
            }`}
          >
            <User className={`w-4 h-4 ${overHero ? 'text-amber-300' : 'text-[var(--brand-primary)]'}`} strokeWidth={1.5} />
            <span>My trips</span>
          </Link>
          <Link
            href="/enquire"
            className={`min-h-[42px] inline-flex items-center gap-1.5 rounded-full text-white text-sm font-semibold px-5 py-2 transition-colors ${
              overHero
                ? 'bg-[var(--brand-accent)] hover:bg-amber-600'
                : 'bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)]'
            }`}
          >
            <span>Plan a trip</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Mobile Quick Actions + Drawer Trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/enquire"
            className={`min-h-[40px] inline-flex items-center rounded-full text-white text-xs font-semibold px-3.5 py-2 transition-colors ${
              overHero ? 'bg-[var(--brand-accent)]' : 'bg-[var(--brand-primary)]'
            }`}
          >
            Enquire
          </Link>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border cursor-pointer transition-colors ${
              overHero
                ? 'bg-white/12 border-white/25 text-white'
                : 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-primary)]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Height Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-4 shadow-xl">
          <div className="space-y-4">
            <div>
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Explore</p>
              <div className="grid grid-cols-2 gap-1.5 text-sm font-medium">
                <Link href="/" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)]">Home</Link>
                <Link href="/destinations" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)]">Destinations</Link>
                <Link href="/packages" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)]">Packages</Link>
                <Link href="/villas" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)]">Luxury Villas</Link>
                <Link href="/farmhouses" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)]">Farmhouses</Link>
                <Link href="/cruises/cordelia" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl bg-[var(--bg-canvas)] text-[var(--text-primary)]">Cordelia Cruises</Link>
              </div>
            </div>

            <div>
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">Company &amp; Help</p>
              <div className="space-y-0.5 text-sm font-medium text-[var(--text-secondary)]">
                <Link href="/custom-trip" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl hover:bg-[var(--bg-canvas)]">Custom trip planner</Link>
                <Link href="/about" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl hover:bg-[var(--bg-canvas)]">About Hari Holiday Home</Link>
                <Link href="/faq" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center px-3 rounded-xl hover:bg-[var(--bg-canvas)]">Frequently asked questions</Link>
                <Link href="/contact" onClick={() => setMobileOpen(false)} className="min-h-[44px] flex items-center justify-between px-3 rounded-xl hover:bg-[var(--bg-canvas)]">
                  <span>Contact &amp; Support</span>
                  <PhoneCall className="w-4 h-4 text-[var(--brand-primary)]" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-default)] grid grid-cols-2 gap-3">
              <Link
                href="/my-trips"
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-default)] text-[var(--text-primary)] text-sm font-medium"
              >
                <User className="w-4 h-4 text-[var(--brand-primary)]" strokeWidth={1.5} />
                <span>My trips</span>
              </Link>
              <Link
                href="/enquire"
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] flex items-center justify-center gap-1.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold"
              >
                <span>Plan a trip</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
