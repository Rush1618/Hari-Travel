import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DESTINATIONS, INITIAL_PACKAGES } from '@/lib/catalog';
import { withBasePath } from '@/lib/assets';
import { ArrowRight, Check, Scale } from 'lucide-react';

export const metadata = {
  title: 'Holiday Packages — Hari Holiday Home',
  description: 'Explore domestic and international holiday packages with transparent enquiry-based quoting.',
};

export default function PackagesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />

      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-14 sm:py-20">
        <img
          src={withBasePath('/images/dest-rajasthan.jpg')}
          alt="Rajasthan heritage palace"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em]">Holiday packages</h1>
            <p className="mt-2.5 text-sm sm:text-base text-stone-200 max-w-2xl leading-relaxed">
              Explore our featured holiday ideas. Exact pricing, travel dates, and hotel tiers are confirmed in your written quotation before any payment.
            </p>
          </div>
          <Link
            href="/packages/compare"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/22 border border-white/25 text-white text-sm font-medium transition-colors shrink-0"
          >
            <Scale className="w-4 h-4" /> Compare packages
          </Link>
        </div>
      </section>

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
          {INITIAL_PACKAGES.map((pkg) => {
            const destImage = DESTINATIONS.find((d) => d.slug === pkg.destinationSlug)?.image;
            return (
              <div
                key={pkg.slug}
                className="group rounded-2xl bg-white border border-[var(--border-default)] hover:border-[var(--brand-primary)]/45 transition-colors overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {destImage && (
                    <div className="aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden bg-[var(--bg-subtle)]">
                      <img
                        src={destImage}
                        alt={pkg.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[var(--brand-primary)]">
                        {pkg.destinationName} · {pkg.category}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--brand-accent)]">
                        Quote on request
                      </span>
                    </div>
                    <h2 className="mt-2.5 text-2xl font-semibold text-[var(--text-primary)]">{pkg.name}</h2>
                    <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{pkg.shortDescription}</p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[var(--brand-primary)] shrink-0" strokeWidth={2} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[var(--border-default)] flex items-center justify-between">
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] hover:underline"
                  >
                    View details <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/enquire?destination=${encodeURIComponent(pkg.destinationName)}&package=${encodeURIComponent(pkg.name)}`}
                    className="min-h-[40px] inline-flex items-center px-4 py-2 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-semibold transition-colors"
                  >
                    Request quote
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
