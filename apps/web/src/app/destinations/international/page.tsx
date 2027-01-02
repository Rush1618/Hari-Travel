import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DestinationDirectory } from '@/components/DestinationDirectory';
import { withBasePath } from '@/lib/assets';

export const metadata = {
  title: 'International Holidays — Hari Holiday Home',
  description: 'Dubai, Maldives, Sri Lanka, Seychelles, Russia, Thailand, and Singapore holiday enquiries.',
};

export default function InternationalDestinationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-14">
        <img src={withBasePath('/images/dest-maldives.jpg')} alt="Maldives overwater villas" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative max-w-7xl mx-auto px-6">
          <p className="text-xs font-mono text-amber-300">Global Escapes</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">International holidays</h1>
          <p className="mt-2 text-sm text-stone-200 max-w-2xl">
            International holiday planning for Dubai, Maldives, Sri Lanka, Seychelles, Russia, Thailand, and Singapore. Always verify current entry and visa rules before travel.
          </p>
        </div>
      </section>
      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-6 py-10 w-full">
        <DestinationDirectory initialScope="INTERNATIONAL" />
      </main>
      <Footer />
    </div>
  );
}
