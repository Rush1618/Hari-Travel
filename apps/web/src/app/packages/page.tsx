import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { INITIAL_PACKAGES } from '@/lib/catalog';
import { ArrowRight, Scale } from 'lucide-react';

export const metadata = {
  title: 'Holiday Packages — Hari Holiday Home',
  description: 'Explore domestic and international holiday packages with transparent enquiry-based quoting.',
};

export default function PackagesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">Holiday Packages</h1>
            <p className="mt-2 text-[var(--text-secondary)] max-w-2xl">
              Initial advertised packages preserved in draft/unverified state while pricing, dates, and inclusions are finalized with the business owner.
            </p>
          </div>
          <Link
            href="/packages/compare"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--brand-primary)] text-[var(--brand-primary)] text-sm font-semibold hover:bg-[var(--brand-primary)] hover:text-white transition"
          >
            <Scale className="w-4 h-4" /> Compare Packages
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {INITIAL_PACKAGES.map((pkg) => (
            <div key={pkg.slug} className="rounded-xl bg-white border border-[var(--border-default)] p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--brand-primary)]">
                    {pkg.destinationName} • {pkg.category}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
                    Draft • Custom Quote
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-bold">{pkg.name}</h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{pkg.shortDescription}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {pkg.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-default)] flex items-center justify-between">
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand-primary)] hover:underline"
                >
                  View Details <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/enquire?destination=${encodeURIComponent(pkg.destinationName)}&package=${encodeURIComponent(pkg.name)}`}
                  className="px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-semibold hover:bg-[var(--brand-primary-hover)] transition"
                >
                  Request Booking / Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
