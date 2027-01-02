import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { AccommodationType } from '@hhh/shared';
import { withBasePath } from '@/lib/assets';
import { AlertCircle, BedDouble, MapPin } from 'lucide-react';

export function generateStaticParams() {
  return [{ slug: 'panchgani-luxury-3-bhk-villa' }];
}

export const metadata = {
  title: 'Panchgani Luxury 3 BHK Villa — Hari Holiday Home',
};

export default function VillaDetailPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-6 text-xs text-[var(--text-secondary)]">
          <Link href="/villas" className="hover:underline">Villas & Holiday Homes</Link> / <span>Panchgani Luxury 3 BHK Villa</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-900/10 overflow-hidden flex flex-col">
            <div className="aspect-video w-full overflow-hidden bg-slate-100">
              <img
                src={withBasePath('/images/villa-panchgani.jpg')}
                alt="Panchgani Luxury 3 BHK Villa"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <MapPin className="w-4 h-4" strokeWidth={1.5} /> Panchgani, Maharashtra
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900">Panchgani Luxury 3 BHK Villa</h1>
              <div className="flex items-center gap-4 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5"><BedDouble className="w-4 h-4" strokeWidth={1.5} /> 3 BHK private villa</span>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>
                  This property listing is in draft state. Exact capacity, pool/kitchen/parking rules, check-in/out timings, and nightly seasonal pricing are provided in your confirmed quotation after supplier check.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EnquiryForm
              compact
              defaultDestination="Panchgani, Maharashtra"
              defaultAccommodation={AccommodationType.VILLA}
              defaultCategory="Villa Stay"
              title="Request Villa Availability"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
