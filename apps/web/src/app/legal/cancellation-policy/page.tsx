import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata = { title: 'Cancellation Policy — Hari Holiday Home' };

export default function CancellationPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-4">
        <h1 className="text-3xl font-bold">Cancellation Policy</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          All cancellations are governed by the specific hotel, villa, airline, transport, and cruise supplier cancellation terms attached to your confirmed quotation.
        </p>
      </main>
      <Footer />
    </div>
  );
}
