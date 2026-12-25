import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { AccommodationType } from '@hhh/shared';

export const metadata = {
  title: 'Farmhouses & Group Stays — Hari Holiday Home',
  description: 'Group accommodation, family get-togethers, and private celebration stays across India.',
};

export default function FarmhousesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="max-w-3xl mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold">Farmhouses & Group Stays</h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Planning a family get-together, birthday celebration, anniversary, or weekend group retreat? Submit your occasion and guest count below. Event permissions and venue availability are confirmed with property owners prior to booking.
          </p>
        </div>
        <EnquiryForm
          defaultAccommodation={AccommodationType.FARMHOUSE}
          defaultCategory="Family Celebration / Group Stay"
          title="Group & Celebration Stay Enquiry"
        />
      </main>
      <Footer />
    </div>
  );
}
