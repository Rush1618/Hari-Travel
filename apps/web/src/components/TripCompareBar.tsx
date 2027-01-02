'use client';

import Link from 'next/link';
import { useTripShortlist } from './TripShortlistContext';
import { ArrowRight, BookmarkCheck, X } from 'lucide-react';

export function TripCompareBar() {
  const { items, toggleItem, clear } = useTripShortlist();

  if (items.length === 0) return null;

  const combinedDestinations = items.map((i) => i.name).join(', ');

  return (
    <div
      role="region"
      aria-label="Shortlisted destinations"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-[#142226] text-white border border-white/15 shadow-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300">
          <BookmarkCheck className="w-4 h-4" strokeWidth={1.5} />
          Shortlist ({items.length}/3):
        </span>
        {items.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => toggleItem(item)}
            className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors"
            title={`Remove ${item.name}`}
          >
            <span>{item.name}</span>
            <X className="w-3 h-3 text-stone-300" />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={clear}
          className="px-2.5 py-2 text-xs text-stone-300 hover:text-white cursor-pointer transition-colors"
        >
          Clear
        </button>
        <Link
          href={`/enquire?destination=${encodeURIComponent(combinedDestinations)}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand-accent)] hover:bg-amber-600 text-white text-xs font-semibold px-4 py-2.5 transition-colors active:scale-[0.98]"
        >
          Enquire for all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
