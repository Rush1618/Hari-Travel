import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { withBasePath } from '@/lib/assets';
import { ArrowRight, Check, Ship } from 'lucide-react';

export const metadata = {
  title: 'Cruise Holidays — Hari Holiday Home',
};

export default function CruisesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-14">
        <img src={withBasePath('/images/cruise-cordelia.jpg')} alt="Ocean cruise ship at sunset" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative max-w-7xl mx-auto px-6">
          <p className="text-xs font-mono text-amber-300">Sea Holidays</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Cruise holidays</h1>
          <p className="mt-2 text-sm text-stone-200 max-w-2xl">
            Explore cruise holiday planning with dedicated consultant support for cabin selection and sailing schedules.
          </p>
        </div>
      </section>

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="rounded-2xl bg-white border border-[var(--border-default)] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[var(--bg-subtle)]">
            <img src={withBasePath('/images/cruise-cordelia.jpg')} alt="Cordelia Cruises" className="w-full h-full object-cover" />
          </div>
          <div className="lg:col-span-6 p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--brand-primary)]">
                <Ship className="w-4 h-4" /> Featured Cruise Offering
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold">Cordelia Cruises</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                Sailing dates, cabin categories, meals, entertainment, and port charges are verified directly against authorized supplier schedules at the time of enquiry.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)]">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[var(--brand-primary)]" /> Cabin category guidance for families &amp; couples</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[var(--brand-primary)]" /> Pre- and post-cruise hotel &amp; transfer assistance</li>
              </ul>
            </div>
            <div>
              <Link
                href="/cruises/cordelia"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-sm font-medium transition-colors"
              >
                Explore Cordelia Cruises <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
