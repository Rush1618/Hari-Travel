import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DestinationDirectory } from '@/components/DestinationDirectory';

export const metadata = {
  title: 'Domestic Holidays in India — Hari Holiday Home',
  description: 'Goa, Maharashtra, Kashmir, Kerala, Ladakh, Sikkim, Himachal Pradesh, Andaman, and Rajasthan holidays.',
};

export default function DomesticDestinationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl sm:text-4xl font-bold">Domestic Holidays</h1>
        <p className="mt-2 text-[var(--text-secondary)] max-w-2xl">
          Curated India travel experiences across beaches, Himalayan valleys, backwaters, and heritage circuits.
        </p>
        <div className="mt-8">
          <DestinationDirectory initialScope="DOMESTIC" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
