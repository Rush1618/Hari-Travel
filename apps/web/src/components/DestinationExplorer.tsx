'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { DESTINATIONS, DestinationItem } from '@/lib/catalog';
import { useTripShortlist } from './TripShortlistContext';
import { ArrowRight, Bookmark, BookmarkCheck, Calendar, Eye, MapPin, X } from 'lucide-react';

export function DestinationExplorer() {
  const [scope, setScope] = useState<'ALL' | 'DOMESTIC' | 'INTERNATIONAL'>('ALL');
  const [previewDest, setPreviewDest] = useState<DestinationItem | null>(null);
  const { toggleItem, hasItem } = useTripShortlist();

  useEffect(() => {
    if (!previewDest) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setPreviewDest(null);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewDest]);

  const domesticCount = DESTINATIONS.filter((d) => d.scope === 'DOMESTIC').length;
  const internationalCount = DESTINATIONS.filter((d) => d.scope === 'INTERNATIONAL').length;

  const visible = DESTINATIONS.filter((d) => (scope === 'ALL' ? true : d.scope === scope)).slice(0, 8);

  return (
    <section className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-4 sm:space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="flex items-end justify-between gap-3 md:block">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Popular destinations
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)] tabular-nums">
              {domesticCount} India · {internationalCount} International · Save up to 3
            </p>
          </div>
          <Link href="/destinations" className="md:hidden shrink-0 text-xs font-semibold text-[var(--brand-primary)] hover:underline pb-0.5">
            View all →
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-1 sm:flex-initial rounded-xl bg-white border border-[var(--border-default)] p-1">
            {(
              [
                { id: 'ALL', label: 'All' },
                { id: 'DOMESTIC', label: `India (${domesticCount})` },
                { id: 'INTERNATIONAL', label: `Intl (${internationalCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScope(tab.id)}
                className={`flex-1 sm:flex-initial min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  scope === tab.id
                    ? 'bg-[var(--brand-primary)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <Link href="/destinations" className="hidden md:inline-flex items-center text-sm font-medium text-[var(--brand-primary)] hover:underline py-2">
            View all →
          </Link>
        </div>
      </div>

      {/* 2-column compact grid on mobile, 4-column equal-ratio grid on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {visible.map((dest) => {
          const saved = hasItem(dest.slug);
          return (
            <article
              key={dest.slug}
              className="group rounded-2xl bg-white border border-[var(--border-default)] hover:border-[var(--brand-primary)]/45 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden flex flex-col justify-between h-full"
            >
              <div>
                <div className="relative w-full overflow-hidden bg-[var(--bg-subtle)] aspect-[4/3]">
                  {dest.image ? (
                    <>
                      <Image
                        src={dest.image}
                        alt={`${dest.name} travel destination`}
                        fill
                        sizes="(max-width: 1023px) 50vw, 25vw"
                        quality={75}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <p className="text-[11px] font-medium text-amber-200">Best season: {dest.bestSeason}</p>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-end p-4 border-b border-[var(--border-default)]">
                      <span className="font-mono text-xs text-[var(--text-muted)]">{dest.country}</span>
                    </div>
                  )}

                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewDest(dest)}
                      aria-label={`Quick preview ${dest.name}`}
                      className="h-9 px-2.5 rounded-lg bg-white/90 hover:bg-white text-slate-900 text-xs font-medium inline-flex items-center gap-1 shadow-sm cursor-pointer transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span className="hidden sm:inline">Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleItem({ slug: dest.slug, name: dest.name, subtitle: dest.country })}
                      aria-pressed={saved}
                      aria-label={saved ? `Remove ${dest.name} from shortlist` : `Save ${dest.name} to shortlist`}
                      className={`h-9 px-2.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 shadow-sm cursor-pointer transition-colors ${
                        saved
                          ? 'bg-[var(--brand-primary)] text-white'
                          : 'bg-white/90 hover:bg-white text-slate-900'
                      }`}
                    >
                      {saved ? <BookmarkCheck className="w-3.5 h-3.5" strokeWidth={1.5} /> : <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} />}
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>

                <div className="p-3 sm:p-4">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs text-[var(--text-secondary)] mb-1">
                    <span className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] truncate">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[var(--brand-primary)] shrink-0" strokeWidth={1.5} />
                      <span className="truncate">{dest.country}</span>
                    </span>
                    <span className="hidden sm:inline font-mono text-[10px] text-[var(--text-muted)]">
                      {dest.scope === 'DOMESTIC' ? 'Domestic' : 'Intl'}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-lg font-semibold text-[var(--text-primary)] truncate">
                    {dest.name}
                  </h3>
                  <p className="hidden sm:block mt-1 text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">{dest.shortIntro}</p>
                </div>
              </div>

              <div className="px-3 sm:px-5 py-2.5 sm:py-3.5 border-t border-[var(--border-default)] flex justify-between items-center text-[11px] sm:text-xs font-medium">
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="inline-flex items-center gap-1 text-[var(--brand-primary)] hover:underline py-1"
                >
                  Explore <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
                </Link>
                <Link
                  href={`/enquire?destination=${encodeURIComponent(dest.name)}`}
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1 whitespace-nowrap"
                >
                  <span className="sm:hidden">Quote</span>
                  <span className="hidden sm:inline">Request quote</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick Preview Modal */}
      {previewDest && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setPreviewDest(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white border border-[var(--border-default)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {previewDest.image && (
              <div className="aspect-video w-full overflow-hidden bg-[var(--bg-subtle)] relative">
                <Image
                  src={previewDest.image}
                  alt={previewDest.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 576px"
                  quality={78}
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPreviewDest(null)}
                  aria-label="Close preview"
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow cursor-pointer hover:bg-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono text-[var(--text-muted)]">{previewDest.country}</p>
                  <h3 id="preview-modal-title" className="text-2xl font-semibold text-[var(--text-primary)]">
                    {previewDest.name}
                  </h3>
                </div>
                {!previewDest.image && (
                  <button
                    type="button"
                    onClick={() => setPreviewDest(null)}
                    aria-label="Close preview"
                    className="w-10 h-10 rounded-lg border border-[var(--border-default)] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{previewDest.shortIntro}</p>

              <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-default)] p-3.5 text-xs flex items-start gap-2">
                <Calendar className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">Best season: </span>
                  <span className="text-[var(--text-secondary)]">{previewDest.bestSeason}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="font-semibold text-[var(--text-primary)] mb-1.5">Attractions</p>
                  <ul className="space-y-1 text-[var(--text-secondary)]">
                    {previewDest.attractions.map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-[var(--text-primary)] mb-1.5">Experiences</p>
                  <ul className="space-y-1 text-[var(--text-secondary)]">
                    {previewDest.experiences.map((ex) => (
                      <li key={ex}>• {ex}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-default)] flex flex-wrap gap-3 justify-end">
                <Link
                  href={`/destinations/${previewDest.slug}`}
                  onClick={() => setPreviewDest(null)}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--border-default)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] inline-flex items-center"
                >
                  Full destination guide
                </Link>
                <Link
                  href={`/enquire?destination=${encodeURIComponent(previewDest.name)}`}
                  onClick={() => setPreviewDest(null)}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-sm font-medium inline-flex items-center gap-1.5 active:scale-[0.98] transition-all"
                >
                  Plan this trip <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
