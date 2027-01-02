import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FaqAccordion } from '@/components/FaqAccordion';
import { withBasePath } from '@/lib/assets';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Frequently Asked Questions — Hari Holiday Home',
};

export default function FaqPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-14">
        <img src={withBasePath('/images/dest-himachal.jpg')} alt="Himachal mountain valley" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative max-w-4xl mx-auto px-6">
          <p className="text-xs font-mono text-amber-300">Help &amp; Policies</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Frequently asked questions</h1>
          <p className="mt-2 text-sm text-stone-200">
            Clear answers on custom quotes, supplier confirmations, villa celebrations, and payment options.
          </p>
        </div>
      </section>

      <main id="main-content" className="flex-1 w-full">
        <FaqAccordion title="Booking, quotes &amp; payments" />

        <div className="max-w-4xl mx-auto px-6 pb-16">
          <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold text-base">Still have a question about your trip?</h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Send your dates and preferences directly to our travel desk.
              </p>
            </div>
            <Link
              href="/enquire"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] text-white text-sm font-medium px-5 py-2.5 shrink-0"
            >
              Enquire now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
