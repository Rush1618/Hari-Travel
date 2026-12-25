'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Compass, Menu, X, ChevronDown } from 'lucide-react';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F4F1EA]/95 backdrop-blur border-b border-[var(--border-default)]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-lg tracking-tight text-[var(--text-primary)]">
          <Compass className="w-5 h-5 text-[var(--brand-primary)]" strokeWidth={1.5} />
          <span>Hari Holiday Home</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]">
          <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">Home</Link>
          <div className="relative group">
            <Link href="/destinations" className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] py-2 transition-colors">
              Destinations <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
            <div className="hidden group-hover:block absolute left-0 top-full w-56 rounded-xl bg-white border border-[var(--border-default)] shadow-sm p-1.5">
              <Link href="/destinations" className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">All destinations</Link>
              <Link href="/destinations/domestic" className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Domestic holidays</Link>
              <Link href="/destinations/international" className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">International holidays</Link>
            </div>
          </div>
          <Link href="/packages" className="hover:text-[var(--text-primary)] transition-colors">Packages</Link>
          <div className="relative group">
            <Link href="/villas" className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] py-2 transition-colors">
              Villas & stays <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
            <div className="hidden group-hover:block absolute left-0 top-full w-60 rounded-xl bg-white border border-[var(--border-default)] shadow-sm p-1.5">
              <Link href="/villas" className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Luxury villas & holiday homes</Link>
              <Link href="/farmhouses" className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]">Farmhouses & group stays</Link>
            </div>
          </div>
          <Link href="/cruises/cordelia" className="hover:text-[var(--text-primary)] transition-colors">Cruises</Link>
          <Link href="/custom-trip" className="hover:text-[var(--text-primary)] transition-colors">Custom trip</Link>
          <Link href="/about" className="hover:text-[var(--text-primary)] transition-colors">About</Link>
          <Link href="/contact" className="hover:text-[var(--text-primary)] transition-colors">Contact</Link>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link href="/my-trips" className="text-sm font-medium text-[var(--brand-primary)] hover:text-[var(--brand-primary-hover)] transition-colors">
            My trips
          </Link>
          <Link
            href="/enquire"
            className="inline-flex items-center rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-sm font-medium px-4 py-2 transition-colors"
          >
            Book now
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg border border-slate-900/10 text-slate-900"
        >
          {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-900/10 bg-white px-6 py-4 space-y-2 text-sm font-medium text-slate-700">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-2">Home</Link>
          <Link href="/destinations" onClick={() => setMobileOpen(false)} className="block py-2">All destinations</Link>
          <Link href="/destinations/domestic" onClick={() => setMobileOpen(false)} className="block py-2 pl-4 text-slate-500">Domestic holidays</Link>
          <Link href="/destinations/international" onClick={() => setMobileOpen(false)} className="block py-2 pl-4 text-slate-500">International holidays</Link>
          <Link href="/packages" onClick={() => setMobileOpen(false)} className="block py-2">Holiday packages</Link>
          <Link href="/villas" onClick={() => setMobileOpen(false)} className="block py-2">Villas & holiday homes</Link>
          <Link href="/farmhouses" onClick={() => setMobileOpen(false)} className="block py-2">Farmhouses & group stays</Link>
          <Link href="/cruises/cordelia" onClick={() => setMobileOpen(false)} className="block py-2">Cordelia Cruises</Link>
          <Link href="/custom-trip" onClick={() => setMobileOpen(false)} className="block py-2">Custom trip planner</Link>
          <Link href="/about" onClick={() => setMobileOpen(false)} className="block py-2">About</Link>
          <Link href="/faq" onClick={() => setMobileOpen(false)} className="block py-2">FAQ</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)} className="block py-2">Contact</Link>
          <div className="pt-3 border-t border-slate-900/10 flex gap-3">
            <Link href="/my-trips" onClick={() => setMobileOpen(false)} className="flex-1 text-center py-2.5 rounded-lg border border-slate-900/15 text-slate-900 font-medium">
              My trips
            </Link>
            <Link href="/enquire" onClick={() => setMobileOpen(false)} className="flex-1 text-center py-2.5 rounded-lg bg-[var(--brand-primary)] text-white font-medium">
              Book now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
