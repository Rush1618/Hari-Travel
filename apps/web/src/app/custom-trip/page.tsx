import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata = {
  title: 'Customized Trip Planning — Hari Holiday Home',
  description: 'Plan a personalized domestic or international itinerary with our travel consultants.',
};

export default function CustomTripPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Customized Trip Planner</h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Need a trip tailored to your family, honeymoon, senior citizens, corporate group, or celebration? Tell us your preferences and our travel consultants will prepare an itemized quotation.
          </p>
        </div>

        <EnquiryForm
          title="Custom Itinerary Request"
          subtitle="Every custom request receives an enquiry reference number and is reviewed by an authorized travel consultant."
        />
      </main>
      <Footer />
    </div>
  );
}
