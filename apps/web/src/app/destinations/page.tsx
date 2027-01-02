import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DestinationDirectory } from '@/components/DestinationDirectory';
import { withBasePath } from '@/lib/assets';

export const metadata = {
  title: 'All Destinations — Hari Holiday Home',
  description: 'Explore domestic and international holiday destinations across India, Asia, Middle East, and Indian Ocean islands.',
};

export default function DestinationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-8 sm:py-14">
        <img src={withBasePath('/images/dest-andaman.jpg')} alt="Andaman tropical cove" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em]">All destinations</h1>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-stone-200 max-w-2xl">
            9 domestic India &amp; 7 international destinations tailored to your dates and stay preference.
          </p>
        </div>
      </section>
      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 w-full">
        <DestinationDirectory initialScope="ALL" />
      </main>
      <Footer />
    </div>
  );
}
