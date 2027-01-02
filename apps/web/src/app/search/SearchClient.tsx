'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { DESTINATIONS, INITIAL_PACKAGES } from '@/lib/catalog';
import { AlertCircle } from 'lucide-react';

export function SearchClient() {
  const sp = useSearchParams();
  const q = (sp.get('q') || '').trim().toLowerCase();
  const cat = (sp.get('category') || '').trim().toLowerCase();

  const matchedDestinations = DESTINATIONS.filter((d) => {
    const matchesQ = !q || d.name.toLowerCase().includes(q) || d.shortIntro.toLowerCase().includes(q);
    const matchesCat = !cat || d.categories.some((c) => c.toLowerCase().includes(cat));
    return matchesQ && matchesCat;
  });

  const matchedPackages = INITIAL_PACKAGES.filter((p) => {
    const matchesQ = !q || p.name.toLowerCase().includes(q) || p.destinationName.toLowerCase().includes(q);
    const matchesCat = !cat || p.category.toLowerCase().includes(cat);
    return matchesQ && matchesCat;
  });

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold">Holiday Search Results</h1>
        <div className="mt-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Results are <strong>enquiry-based recommendations</strong> from our catalogue, not real-time confirmed inventory. Submit an enquiry to receive verified availability and pricing.
          </span>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Matching Destinations ({matchedDestinations.length})</h2>
        {matchedDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matchedDestinations.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="rounded-xl bg-white border border-[var(--border-default)] p-5 hover:border-[var(--brand-primary)] transition">
                <h3 className="font-bold">{d.name}</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{d.shortIntro}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white border border-[var(--border-default)] p-5 text-sm text-[var(--text-secondary)]">
            No destinations matched your filter.{' '}
            <Link href="/custom-trip" className="text-[var(--brand-primary)] font-semibold hover:underline">
              Plan a custom trip →
            </Link>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Matching Packages ({matchedPackages.length})</h2>
        {matchedPackages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {matchedPackages.map((p) => (
              <Link key={p.slug} href={`/packages/${p.slug}`} className="rounded-xl bg-white border border-[var(--border-default)] p-5 hover:border-[var(--brand-primary)] transition">
                <h3 className="font-bold">{p.name}</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{p.shortDescription}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white border border-[var(--border-default)] p-5 text-sm text-[var(--text-secondary)]">
            No packages matched your filter yet.{' '}
            <Link href="/enquire" className="text-[var(--brand-primary)] font-semibold hover:underline">
              Request a custom quote →
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
