'use client';

import { useState } from 'react';
import Link from 'next/link';
import { DESTINATIONS } from '@/lib/catalog';
import { MapPin, ArrowRight } from 'lucide-react';

export function DestinationDirectory({ initialScope = 'ALL' }: { initialScope?: 'ALL' | 'DOMESTIC' | 'INTERNATIONAL' }) {
  const [scope, setScope] = useState<'ALL' | 'DOMESTIC' | 'INTERNATIONAL'>(initialScope);
  const [category, setCategory] = useState('ALL');
  const [query, setQuery] = useState('');

  const categories = ['ALL', 'Beach', 'Mountains', 'Family', 'Honeymoon', 'Adventure', 'Luxury', 'Group', 'Weekend'];

  const filtered = DESTINATIONS.filter((d) => {
    if (scope !== 'ALL' && d.scope !== scope) return false;
    if (category !== 'ALL' && !d.categories.includes(category)) return false;
    if (query.trim() && !d.name.toLowerCase().includes(query.toLowerCase()) && !d.shortIntro.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white p-4 rounded-xl border border-[var(--border-default)]">
        <div className="flex flex-wrap gap-2">
          {(['ALL', 'DOMESTIC', 'INTERNATIONAL'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScope(s)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                scope === s
                  ? 'bg-[var(--brand-primary)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {s === 'ALL' ? 'All Destinations' : s === 'DOMESTIC' ? 'Domestic (India)' : 'International'}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by destination name..."
          className="h-10 rounded-lg border border-[var(--border-default)] px-3 text-sm md:w-64"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
              category === cat
                ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white'
                : 'border-[var(--border-default)] bg-white text-[var(--text-secondary)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((dest) => (
          <div key={dest.slug} className="rounded-xl bg-white border border-slate-900/10 overflow-hidden flex flex-col justify-between">
            <div>
              {dest.image ? (
                <div className="aspect-video w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <img src={dest.image} alt={`${dest.name} travel destination`} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="aspect-video w-full bg-[var(--bg-subtle)] border-b border-[var(--border-default)]" aria-hidden="true" />
              )}
              <div className="p-5">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} /> {dest.country}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {dest.scope === 'DOMESTIC' ? 'Domestic' : 'International'}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{dest.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{dest.shortIntro}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {dest.categories.map((c) => (
                    <span key={c} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-900/8 flex items-center justify-between gap-3">
              <Link
                href={`/destinations/${dest.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--brand-primary)] hover:underline"
              >
                Explore packages <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href={`/enquire?destination=${encodeURIComponent(dest.name)}`}
                className="text-xs font-medium px-3 py-2 rounded-lg border border-slate-900/15 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Request quote
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
