import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DestinationDirectory } from '@/components/DestinationDirectory';

export const metadata = {
  title: 'International Holidays — Hari Holiday Home',
  description: 'Dubai, Maldives, Sri Lanka, Seychelles, Russia, Thailand, and Singapore holiday enquiries.',
};

export default function InternationalDestinationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl sm:text-4xl font-bold">International Holidays</h1>
        <p className="mt-2 text-[var(--text-secondary)] max-w-2xl">
          International holiday planning for Dubai, Maldives, Sri Lanka, Seychelles, Russia, Thailand, and Singapore. Entry and visa requirements must be verified with official authorities prior to travel.
        </p>
        <div className="mt-8">
          <DestinationDirectory initialScope="INTERNATIONAL" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
