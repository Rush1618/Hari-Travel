import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { AccommodationType } from '@hhh/shared';
import { withBasePath } from '@/lib/assets';
import { BedDouble, Home, MapPin, Users } from 'lucide-react';

export const metadata = {
  title: 'Luxury Villas & Holiday Homes — Hari Holiday Home',
  description: 'Private luxury villas, bungalows, and family holiday homes across India for get-togethers and small celebrations.',
};

export default function VillasPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
            <Home className="w-4 h-4" /> Private Stays Across India
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold">Luxury Villas & Holiday Homes</h1>
          <p className="mt-2 text-[var(--text-secondary)] max-w-2xl">
            Private villas, bungalows, and group holiday homes suited for family get-togethers, birthdays, anniversaries, and weekend escapes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <div className="h-full rounded-xl bg-white border border-slate-900/10 overflow-hidden flex flex-col">
              <div className="aspect-video w-full overflow-hidden bg-slate-100">
                <img
                  src={withBasePath('/images/villa-panchgani.jpg')}
                  alt="Panchgani Luxury 3 BHK Villa overlooking Sahyadri hills"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} /> Panchgani, Maharashtra
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    Draft · Quote on request
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold text-slate-900">Panchgani Luxury 3 BHK Villa</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Private 3-bedroom villa in Panchgani preserved from our existing catalogue. Exact amenities, house rules, nightly rates, and date availability are confirmed directly by our villa desk upon enquiry.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5"><BedDouble className="w-4 h-4" strokeWidth={1.5} /> 3 bedrooms</span>
                  <span className="inline-flex items-center gap-1.5"><Users className="w-4 h-4" strokeWidth={1.5} /> Family &amp; group stays</span>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-900/8 flex justify-between items-center">
                  <Link href="/villas/panchgani-luxury-3-bhk-villa" className="text-sm font-medium text-[var(--brand-primary)] hover:underline">
                    View property details →
                  </Link>
                  <Link href="/farmhouses" className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors">
                    Planning a celebration? →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EnquiryForm
              compact
              defaultAccommodation={AccommodationType.VILLA}
              defaultCategory="Villa / Family Stay"
              title="Villa Availability Enquiry"
              subtitle="Share your preferred location, dates, and guest count."
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
