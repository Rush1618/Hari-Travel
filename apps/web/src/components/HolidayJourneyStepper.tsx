'use client';

import { useState } from 'react';
import { CalendarCheck, CheckCircle2, CreditCard, FileText } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Share dates & preferences',
    summary: 'Tell us your destination, travel dates, group size, and whether you prefer hotels, resorts, private villas, or a cruise.',
    detail: 'You receive an enquiry reference number immediately, and your request goes directly to a dedicated travel consultant.',
    icon: CalendarCheck,
  },
  {
    number: '02',
    title: 'Review your itemized quote',
    summary: 'Receive a clear, itemized quotation in INR with accommodation, transfers, inclusions, exclusions, and cancellation terms.',
    detail: 'Request changes or accept your quote directly inside your My Trips portal before any payment is requested.',
    icon: FileText,
  },
  {
    number: '03',
    title: 'Pay safely',
    summary: 'Pay your advance or full amount through verified online payment orders or submit a manual bank/UPI transfer reference.',
    detail: 'Every payment is verified by our backend before updating your booking balance.',
    icon: CreditCard,
  },
  {
    number: '04',
    title: 'Supplier confirmation & vouchers',
    summary: 'Once hotels, villa owners, or cruise operators confirm your reservation, your booking status moves to Confirmed.',
    detail: 'Your final itinerary and travel documents are then unlocked in My Trips.',
    icon: CheckCircle2,
  },
];

export function HolidayJourneyStepper() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];
  const ActiveIcon = current.icon;

  return (
    <section className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full">
      <div className="rounded-2xl bg-white border border-[var(--border-default)] p-4 sm:p-6">
        <div className="max-w-2xl mb-4 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            How booking with us works
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
            Four clear steps from enquiry to confirmed vouchers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          <div className="lg:col-span-7 grid grid-cols-2 gap-2 sm:gap-3">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const active = idx === activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={active}
                  className={`min-h-[68px] sm:min-h-[80px] text-left rounded-xl p-3 sm:p-4 border cursor-pointer transition-colors ${
                    active
                      ? 'border-[var(--brand-primary)] bg-[var(--bg-canvas)]'
                      : 'border-[var(--border-default)] bg-white hover:border-[var(--brand-primary)]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Icon className="w-4 h-4 text-[var(--brand-primary)]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-semibold text-xs sm:text-sm text-[var(--text-primary)] leading-snug">{step.title}</h3>
                </button>
              );
            })}
          </div>

          <div key={current.number} className="lg:col-span-5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-default)] p-4 sm:p-5 animate-panel-in">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-primary)]">
              <ActiveIcon className="w-4 h-4" strokeWidth={1.5} />
              <span>{current.title}</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{current.summary}</p>
            <p className="hidden sm:block mt-3 pt-3 border-t border-[var(--border-default)] text-xs text-[var(--text-muted)] leading-relaxed">
              {current.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
