import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { AccommodationType } from '@hhh/shared';
import { withBasePath } from '@/lib/assets';
import { AlertCircle, Ship } from 'lucide-react';

export const metadata = {
  title: 'Cordelia Cruises — Hari Holiday Home',
  description: 'Request Cordelia Cruises sailing availability, cabin options, and customized cruise holiday quotes.',
};

export default function CordeliaCruisePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <div className="h-full rounded-2xl bg-white border border-slate-900/10 overflow-hidden flex flex-col">
              <div className="aspect-video w-full overflow-hidden bg-slate-100">
                <img
                  src={withBasePath('/images/cruise-cordelia.jpg')}
                  alt="Modern ocean cruise ship sailing at sunset"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-500">
                  <Ship className="w-4 h-4" strokeWidth={1.5} /> Cruise Holidays
                </div>
                <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900">Cordelia Cruises</h1>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  We assist families, couples, and groups with Cordelia Cruises enquiries, cabin recommendations, and pre/post-cruise stays.
                </p>

                <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>
                    Live sailing inventory is not auto-booked on this page. Submitting an enquiry allows our cruise desk to check current departures, cabin categories, taxes, and port fees directly with the authorized supplier.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EnquiryForm
              compact
              defaultDestination="Cordelia Cruises"
              defaultAccommodation={AccommodationType.CRUISE}
              defaultCategory="Cruise"
              title="Request Cruise Availability"
              subtitle="Share preferred sailing month, cabin preference, and number of guests."
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
