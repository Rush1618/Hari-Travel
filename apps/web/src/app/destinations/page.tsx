import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DestinationDirectory } from '@/components/DestinationDirectory';

export const metadata = {
  title: 'All Destinations — Hari Holiday Home',
  description: 'Explore domestic and international holiday destinations across India, Asia, Middle East, and Indian Ocean islands.',
};

export default function DestinationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl sm:text-4xl font-bold">All Destinations</h1>
        <p className="mt-2 text-[var(--text-secondary)] max-w-2xl">
          Browse our domestic and international destinations. Every itinerary is tailored to your travel dates, group size, and accommodation preference.
        </p>
        <div className="mt-8">
          <DestinationDirectory initialScope="ALL" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
