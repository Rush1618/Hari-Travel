'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
      <div className="flex flex-col md:flex-row gap-3 justify-between items-stretch md:items-center bg-white p-3.5 sm:p-4 rounded-2xl border border-[var(--border-default)]">
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2">
          {(['ALL', 'DOMESTIC', 'INTERNATIONAL'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScope(s)}
              className={`shrink-0 min-h-[40px] px-3.5 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                scope === s
                  ? 'bg-[var(--brand-primary)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {s === 'ALL' ? 'All' : s === 'DOMESTIC' ? 'India (9)' : 'International (7)'}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by destination name..."
          className="h-11 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/40 px-3.5 text-sm md:w-64 transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15"
        />
      </div>

      <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1 sm:pb-0">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`shrink-0 min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              category === cat
                ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white'
                : 'border-[var(--border-default)] bg-white text-[var(--text-secondary)] hover:border-[var(--brand-primary)]/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
        {filtered.map((dest) => (
          <div key={dest.slug} className="group rounded-2xl bg-white border border-[var(--border-default)] hover:border-[var(--brand-primary)]/45 overflow-hidden flex flex-col justify-between transition-colors">
            <div>
              {dest.image ? (
                <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <Image
                    src={dest.image}
                    alt={`${dest.name} travel destination`}
                    fill
                    sizes="(max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                    quality={75}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-[var(--bg-subtle)] border-b border-[var(--border-default)]" aria-hidden="true" />
              )}
              <div className="p-3 sm:p-5">
                <div className="flex items-center justify-between text-[11px] sm:text-xs mb-1.5 sm:mb-2.5">
                  <span className="inline-flex items-center gap-1 font-medium text-slate-700 truncate">
                    <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" strokeWidth={1.5} />
                    <span className="truncate">{dest.country}</span>
                  </span>
                  <span className="hidden sm:inline font-mono text-[11px] text-slate-500">
                    {dest.scope === 'DOMESTIC' ? 'Domestic' : 'International'}
                  </span>
                </div>
                <h3 className="text-sm sm:text-xl font-semibold text-slate-900 truncate">{dest.name}</h3>
                <p className="hidden sm:block mt-2 text-sm text-slate-600 leading-relaxed">{dest.shortIntro}</p>
                <div className="hidden sm:flex mt-3 flex-wrap gap-1.5">
                  {dest.categories.map((c) => (
                    <span key={c} className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-3 sm:px-5 py-2.5 sm:py-3.5 border-t border-slate-900/8 flex items-center justify-between gap-1.5 sm:gap-3">
              <Link
                href={`/destinations/${dest.slug}`}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[var(--brand-primary)] hover:underline whitespace-nowrap"
              >
                <span className="sm:hidden">Explore</span>
                <span className="hidden sm:inline">Explore packages</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={1.5} />
              </Link>
              <Link
                href={`/enquire?destination=${encodeURIComponent(dest.name)}`}
                className="text-[11px] sm:text-xs font-medium px-2 sm:px-3 py-1 sm:py-2 rounded-lg border border-slate-900/15 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">Quote</span>
                <span className="hidden sm:inline">Request quote</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
