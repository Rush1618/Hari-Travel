'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, PhoneCall, User, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

type DropdownId = 'destinations' | 'villas' | null;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownId>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const overHero = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onPointerDown(e: PointerEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleEnter = (id: DropdownId) => {
    clearCloseTimer();
    setOpenMenu(id);
  };

  const handleLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 120);
  };

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const navLinkClass = (active: boolean) =>
    overHero
      ? `relative px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
          active
            ? 'text-white font-semibold after:absolute after:inset-x-2 xl:after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-amber-400'
            : 'text-white/90 hover:text-white'
        }`
      : `relative px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
          active
            ? 'text-[var(--brand-primary)] font-semibold after:absolute after:inset-x-2 xl:after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-[var(--brand-accent)]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`;

  return (
    <header
      ref={navRef}
      className={`${isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'} z-40 transition-all duration-300 ${
        overHero
          ? 'bg-[#142226]/48 backdrop-blur-md border-b border-white/15'
          : 'bg-[#F3EFE6]/92 backdrop-blur-xl border-b border-[var(--border-default)] shadow-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[var(--brand-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 xl:h-[4.25rem] flex items-center justify-between gap-2 xl:gap-4">
        {/* Bespoke Brand Emblem & Editorial Wordmark */}
        <Link href="/" className="shrink-0" aria-label="Hari Holiday Home — Home">
          <BrandLogo variant={overHero ? 'light' : 'dark'} />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          <Link href="/" className={navLinkClass(isActive('/'))}>
            Home
          </Link>

          {/* Destinations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter('destinations')}
            onMouseLeave={handleLeave}
          >
            <div className="inline-flex items-center">
              <Link
                href="/destinations"
                className={`${navLinkClass(isActive('/destinations'))} pr-1 xl:pr-1.5`}
              >
                Destinations
              </Link>
              <button
                type="button"
                aria-label="Toggle destinations menu"
                aria-expanded={openMenu === 'destinations'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === 'destinations' ? null : 'destinations'))}
                className={`p-1 rounded-md cursor-pointer transition-colors ${
                  overHero ? 'text-white/85 hover:text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${openMenu === 'destinations' ? 'rotate-180' : ''}`}
                  strokeWidth={1.6}
                />
              </button>
            </div>
            {openMenu === 'destinations' && (
              <div className="absolute left-0 top-full pt-2 w-[400px] xl:w-[420px] z-50">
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
            )}
          </div>

          <Link href="/packages" className={navLinkClass(isActive('/packages'))}>
            Packages
          </Link>

          {/* Villas Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter('villas')}
            onMouseLeave={handleLeave}
          >
            <div className="inline-flex items-center">
              <Link
                href="/villas"
                className={`${navLinkClass(isActive('/villas') || isActive('/farmhouses'))} pr-1 xl:pr-1.5`}
              >
                <span className="xl:hidden">Villas</span>
                <span className="hidden xl:inline">Villas &amp; Stays</span>
              </Link>
              <button
                type="button"
                aria-label="Toggle villas menu"
                aria-expanded={openMenu === 'villas'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((cur) => (cur === 'villas' ? null : 'villas'))}
                className={`p-1 rounded-md cursor-pointer transition-colors ${
                  overHero ? 'text-white/85 hover:text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${openMenu === 'villas' ? 'rotate-180' : ''}`}
                  strokeWidth={1.6}
                />
              </button>
            </div>
            {openMenu === 'villas' && (
              <div className="absolute left-0 top-full pt-2 w-64 z-50">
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
            )}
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
        <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
          <Link
            href="/my-trips"
            className={`min-h-[40px] xl:min-h-[42px] inline-flex items-center gap-1.5 rounded-full border px-3 xl:px-4 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors ${
              overHero
                ? 'bg-white/15 border-white/30 text-white hover:bg-white/25'
                : 'bg-[var(--bg-surface)] border-[var(--border-default)] hover:border-[var(--brand-primary)]/45 text-[var(--text-primary)]'
            }`}
          >
            <User className={`w-4 h-4 shrink-0 ${overHero ? 'text-amber-300' : 'text-[var(--brand-primary)]'}`} strokeWidth={1.6} />
            <span>My trips</span>
          </Link>
          <Link
            href="/enquire"
            className={`min-h-[40px] xl:min-h-[42px] inline-flex items-center gap-1.5 rounded-full text-white text-[13px] xl:text-sm font-semibold px-3.5 xl:px-5 py-2 whitespace-nowrap transition-colors ${
              overHero
                ? 'bg-[var(--brand-accent)] hover:bg-amber-600'
                : 'bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)]'
            }`}
          >
            <span>Plan a trip</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.6} />
          </Link>
        </div>

        {/* Mobile & Tablet Quick Actions + Drawer Trigger */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <Link
            href="/my-trips"
            className={`hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              overHero
                ? 'bg-white/15 border-white/30 text-white'
                : 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-primary)]'
            }`}
          >
            <User className={`w-3.5 h-3.5 ${overHero ? 'text-amber-300' : 'text-[var(--brand-primary)]'}`} strokeWidth={1.6} />
            <span>My trips</span>
          </Link>
          <Link
            href="/enquire"
            className={`min-h-[40px] inline-flex items-center rounded-full text-white text-xs font-semibold px-3.5 py-2 whitespace-nowrap transition-colors ${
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
                ? 'bg-white/15 border-white/30 text-white'
                : 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-primary)]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.6} /> : <Menu className="w-5 h-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Backdrop + Drawer */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-black/40 backdrop-blur-[2px] z-30"
          />
          <div className="lg:hidden relative z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-4 shadow-xl">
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
                    <PhoneCall className="w-4 h-4 text-[var(--brand-primary)]" strokeWidth={1.6} />
                  </Link>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-default)] grid grid-cols-2 gap-3">
                <Link
                  href="/my-trips"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[46px] flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-default)] text-[var(--text-primary)] text-sm font-medium"
                >
                  <User className="w-4 h-4 text-[var(--brand-primary)]" strokeWidth={1.6} />
                  <span>My trips</span>
                </Link>
                <Link
                  href="/enquire"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[46px] flex items-center justify-center gap-1.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold"
                >
                  <span>Plan a trip</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
