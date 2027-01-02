import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DestinationDirectory } from '@/components/DestinationDirectory';
import { withBasePath } from '@/lib/assets';

export const metadata = {
  title: 'Domestic Holidays in India — Hari Holiday Home',
  description: 'Goa, Maharashtra, Kashmir, Kerala, Ladakh, Sikkim, Himachal Pradesh, Andaman, and Rajasthan holidays.',
};

export default function DomesticDestinationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-14">
        <img src={withBasePath('/images/dest-kashmir.jpg')} alt="Kashmir Dal Lake" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative max-w-7xl mx-auto px-6">
          <p className="text-xs font-mono text-amber-300">India Holidays</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Domestic holidays</h1>
          <p className="mt-2 text-sm text-stone-200 max-w-2xl">
            Curated India travel experiences across beaches, Himalayan valleys, backwaters, and heritage circuits.
          </p>
        </div>
      </section>
      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-6 py-10 w-full">
        <DestinationDirectory initialScope="DOMESTIC" />
      </main>
      <Footer />
    </div>
  );
}
