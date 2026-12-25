import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata = { title: 'Terms and Conditions — Hari Holiday Home' };

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-4">
        <h1 className="text-3xl font-bold">Terms and Conditions</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          This platform is intended for lawful travel enquiries and bookings. Package prices, seasonal surcharges, and availability remain subject to supplier confirmation until a formal quotation is accepted, payment is verified, and supplier reservation references are issued.
        </p>
      </main>
      <Footer />
    </div>
  );
}
