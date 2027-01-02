'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { withBasePath } from '@/lib/assets';
import { ArrowRight, Check, Home, Mountain, Ship } from 'lucide-react';

const PILLARS = [
  {
    id: 'villas',
    label: 'Private Luxury Villas',
    icon: Home,
    eyebrow: 'Villas, Bungalows & Farmhouses',
    title: 'Private homes across India for family get-togethers & celebrations',
    description:
      'Step away from crowded hotel lobbies. We arrange private 3 BHK+ villas, bungalows, and farmhouses—including Panchgani Luxury 3 BHK Villa—with host-verified rules for birthdays, anniversaries, and weekend group retreats.',
    image: withBasePath('/images/villa-panchgani.jpg'),
    alt: 'Private hillside luxury villa in Panchgani overlooking Sahyadri hills',
    points: [
      'Exclusive-use properties for families and small groups',
      'Host-confirmed capacity, kitchen, pool & parking details',
      'Dedicated celebration & weekend stay coordination',
    ],
    primaryHref: '/villas',
    primaryLabel: 'Explore villas & stays',
    secondaryHref: '/farmhouses',
    secondaryLabel: 'Plan a group celebration',
  },
  {
    id: 'cruises',
    label: 'Cordelia Cruises',
    icon: Ship,
    eyebrow: 'Sea Holidays & Cabin Guidance',
    title: 'Sail the Indian coast with end-to-end cruise planning',
    description:
      'From selecting the right cabin category to coordinating pre- and post-cruise hotel stays and port transfers, our cruise desk checks current sailing schedules directly with authorized operators.',
    image: withBasePath('/images/cruise-cordelia.jpg'),
    alt: 'Modern ocean cruise ship sailing at sunset',
    points: [
      'Interior, Ocean View, Mini Suite & Suite cabin guidance',
      'Transparent breakdown of taxes, port fees & inclusions',
      'Combined cruise + city stay itineraries on request',
    ],
    primaryHref: '/cruises/cordelia',
    primaryLabel: 'Explore Cordelia Cruises',
    secondaryHref: '/enquire?destination=Cordelia%20Cruises',
    secondaryLabel: 'Check sailing availability',
  },
  {
    id: 'circuits',
    label: 'Himalayan & Island Circuits',
    icon: Mountain,
    eyebrow: 'Domestic & International Journeys',
    title: 'Tailored circuits from Ladakh passes to Andaman & Maldives lagoons',
    description:
      'Whether you want a slow-paced Kerala backwater tour, a high-altitude Ladakh expedition, or an international escape to Dubai, Maldives, or Singapore, every itinerary is built around your exact dates.',
    image: withBasePath('/images/dest-ladakh.jpg'),
    alt: 'Pangong Lake in Ladakh surrounded by Himalayan peaks',
    points: [
      '9 domestic India regions & 7 international destinations',
      'Custom pacing for families, honeymooners & senior citizens',
      'Itemized INR quotation before any payment is requested',
    ],
    primaryHref: '/custom-trip',
    primaryLabel: 'Build a custom itinerary',
    secondaryHref: '/destinations',
    secondaryLabel: 'Browse all destinations',
  },
] as const;

export function SignatureEscapes() {
  const [activeId, setActiveId] = useState<'villas' | 'cruises' | 'circuits'>('villas');
  const active = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  return (
    <section className="bg-[#142226] text-white py-9 sm:py-16 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-5 sm:space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em]">
              More than standard tour packages
            </h2>
          </div>

          <div className="flex overflow-x-auto no-scrollbar scroll-px-4 sm:flex-wrap gap-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  aria-pressed={isSelected}
                  className={`shrink-0 min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-white text-[#142226]'
                      : 'bg-white/10 text-stone-200 hover:bg-white/15'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                  <span>{pillar.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div key={active.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-panel-in">
          <div className="relative lg:col-span-7 rounded-2xl overflow-hidden border border-white/15 aspect-[4/3] lg:aspect-[16/10] bg-[#142226]">
            <Image
              src={active.image}
              alt={active.alt}
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              quality={78}
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            <h3 className="text-xl sm:text-3xl font-semibold leading-snug">{active.title}</h3>
            <p className="hidden sm:block text-sm text-stone-300 leading-relaxed">{active.description}</p>

            <ul className="space-y-1.5 sm:space-y-2 pt-0.5">
              {active.points.map((pt, idx) => (
                <li
                  key={pt}
                  className={`${idx > 1 ? 'hidden sm:flex' : 'flex'} items-start gap-2 text-xs sm:text-sm text-stone-200`}
                >
                  <Check className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <Link
                href={active.primaryHref}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[var(--brand-accent)] hover:bg-amber-600 text-white text-sm font-semibold px-5 py-2.5 transition-colors active:scale-[0.98]"
              >
                {active.primaryLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={active.secondaryHref}
                className="hidden sm:inline-flex min-h-[44px] items-center rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium px-5 py-2.5 transition-colors"
              >
                {active.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
