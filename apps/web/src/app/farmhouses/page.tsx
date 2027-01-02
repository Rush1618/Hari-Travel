import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { AccommodationType } from '@hhh/shared';
import { withBasePath } from '@/lib/assets';
import { Check } from 'lucide-react';

export const metadata = {
  title: 'Farmhouses & Group Stays — Hari Holiday Home',
  description: 'Group accommodation, family get-togethers, and private celebration stays across India.',
};

export default function FarmhousesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-14">
        <img src={withBasePath('/images/villa-panchgani.jpg')} alt="Private hillside villa and lawn" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative max-w-7xl mx-auto px-6">
          <p className="text-xs font-mono text-amber-300">Celebrations &amp; Group Retreats</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Farmhouses &amp; group stays</h1>
          <p className="mt-2 text-sm text-stone-200 max-w-2xl">
            Private properties across India for family get-togethers, birthdays, anniversaries, and weekend group retreats.
          </p>
        </div>
      </section>

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col">
            <div className="h-full rounded-2xl overflow-hidden border border-[var(--border-default)] bg-white shadow-sm flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img src={withBasePath('/images/villa-panchgani.jpg')} alt="Group stay villa" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-3">
                <h2 className="text-xl font-semibold">What we coordinate for group stays</h2>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  {[
                    'Exclusive-use farmhouses, bungalows & multi-bedroom villas',
                    'Host-verified guest capacity & celebration/event permissions',
                    'Transparent check-in/out timings, security deposit & meal options',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EnquiryForm
              compact
              defaultAccommodation={AccommodationType.FARMHOUSE}
              defaultCategory="Family Celebration / Group Stay"
              title="Group & Celebration Stay Enquiry"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
