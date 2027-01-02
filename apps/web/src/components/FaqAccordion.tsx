'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'How do I get exact pricing for a holiday or villa?',
    a: 'Submit an enquiry with your destination, travel dates, and group size. Our consultants verify live hotel, villa, or cruise availability and send an itemized INR quotation to your My Trips portal before any payment is requested.',
  },
  {
    q: 'When is my trip officially confirmed?',
    a: 'Your booking moves to Confirmed only after your payment is verified and our operations team records the confirmed reservation reference from the hotel, villa owner, or cruise operator.',
  },
  {
    q: 'Can I book private villas for family celebrations or group stays?',
    a: 'Yes. Use the Villas or Farmhouses enquiry form to share your occasion, guest count, and preferred dates. Property rules and celebration permissions are always confirmed with the host prior to booking.',
  },
  {
    q: 'Can I pay via bank transfer or UPI as well as online checkout?',
    a: 'Yes. Inside your My Trips booking page, you can submit a manual NEFT/RTGS, UPI, cheque, or office payment reference for verification by our finance team.',
  },
];

export function FaqAccordion({ title = 'Common questions' }: { title?: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-14 max-w-4xl mx-auto px-6 w-full">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] mb-6">
        {title}
      </h2>
      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className="rounded-xl bg-white border border-[var(--border-default)] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full min-h-[52px] px-5 py-4 text-left flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-[var(--text-primary)] hover:bg-[var(--bg-canvas)]/60 cursor-pointer transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-[var(--text-secondary)] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-default)] pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
