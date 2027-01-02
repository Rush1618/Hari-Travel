import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { HolidayJourneyStepper } from '@/components/HolidayJourneyStepper';
import { withBasePath } from '@/lib/assets';

export const metadata = {
  title: 'Customized Trip Planning — Hari Holiday Home',
  description: 'Plan a personalized domestic or international itinerary with our travel consultants.',
};

export default function CustomTripPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-14">
        <img src={withBasePath('/images/dest-ladakh.jpg')} alt="Ladakh mountain circuit" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative max-w-5xl mx-auto px-6">
          <p className="text-xs font-mono text-amber-300">Tailored Itineraries</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Customized trip planner</h1>
          <p className="mt-2 text-sm text-stone-200 max-w-2xl">
            Need a trip tailored to your family, honeymoon, senior citizens, corporate group, or celebration? Share your preferences in 3 quick steps.
          </p>
        </div>
      </section>

      <main id="main-content" className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full space-y-10">
        <EnquiryForm
          title="Custom Itinerary Request"
          subtitle="Every custom request receives an enquiry reference number and is reviewed by an authorized travel consultant."
        />
        <HolidayJourneyStepper />
      </main>
      <Footer />
    </div>
  );
}
