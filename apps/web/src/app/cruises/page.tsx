import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Ship } from 'lucide-react';

export const metadata = {
  title: 'Cruise Holidays — Hari Holiday Home',
};

export default function CruisesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl sm:text-4xl font-bold">Cruise Holidays</h1>
        <p className="mt-2 text-[var(--text-secondary)] max-w-2xl">
          Explore cruise holiday planning with dedicated consultant support for cabin selection and sailing schedules.
        </p>

        <div className="mt-8 rounded-2xl bg-white border border-[var(--border-default)] p-8 max-w-2xl shadow-sm">
          <Ship className="w-8 h-8 text-[var(--brand-primary)] mb-4" />
          <h2 className="text-2xl font-bold">Cordelia Cruises</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Featured cruise offering. Sailing dates, cabin categories, inclusions, and port charges are verified directly against authorized supplier schedules at the time of enquiry.
          </p>
          <Link
            href="/cruises/cordelia"
            className="mt-6 inline-flex items-center px-5 py-2.5 rounded-lg bg-[var(--brand-primary)] text-white text-sm font-semibold hover:bg-[var(--brand-primary-hover)] transition"
          >
            Explore Cordelia Cruises →
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
