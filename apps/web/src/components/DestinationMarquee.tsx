'use client';

import Link from 'next/link';
import { Compass } from 'lucide-react';

const MARQUEE_ITEMS = [
  { label: 'Goa', href: '/destinations/goa' },
  { label: 'Kerala Backwaters', href: '/destinations/kerala' },
  { label: 'Kashmir Valley', href: '/destinations/kashmir' },
  { label: 'Ladakh Highlands', href: '/destinations/ladakh' },
  { label: 'Rajasthan Palaces', href: '/destinations/rajasthan' },
  { label: 'Andaman Islands', href: '/destinations/andaman-and-nicobar' },
  { label: 'Maldives Lagoons', href: '/destinations/maldives' },
  { label: 'Dubai Skyline', href: '/destinations/dubai' },
  { label: 'Singapore', href: '/destinations/singapore' },
  { label: 'Thailand', href: '/destinations/thailand' },
  { label: 'Seychelles', href: '/destinations/seychelles' },
  { label: 'Panchgani Luxury Villas', href: '/villas' },
  { label: 'Cordelia Cruises', href: '/cruises/cordelia' },
];

export function DestinationMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Popular destinations ribbon"
      className="relative overflow-hidden bg-[#142226] text-stone-200 border-y border-white/10 py-3.5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#142226] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#142226] to-transparent z-10" />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <Link
            key={`${item.label}-${idx}`}
            href={item.href}
            className="inline-flex items-center gap-4 px-5 text-xs sm:text-[13px] font-medium tracking-[0.08em] uppercase text-stone-200/90 hover:text-amber-300 transition-colors whitespace-nowrap"
          >
            <span>{item.label}</span>
            <Compass className="w-3.5 h-3.5 text-amber-400/70 shrink-0" strokeWidth={1.5} />
          </Link>
        ))}
      </div>
    </div>
  );
}
